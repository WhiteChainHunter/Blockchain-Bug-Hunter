# [BBH-2026-0-000303] traidag/patricia + snapshot_bridge: unchecked Node::Branch depth (>= KEY_BITS) triggers out-of-bounds key_bit panic (panic = abort / SIGABRT) before root or certificate verification

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000303` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L2, L6, L7` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/traidag/src/patricia/proof.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/patricia/proof.rs#L139-L162) (`L139-L162`) — `Proof::decode` validates `start + length <= KEY_BITS` (384) for `Node::Extension` but decodes `Node::Branch { depth }` without checking `depth < KEY_BITS`
- [`crates/traidag/src/patricia/verify.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/patricia/verify.rs#L55-L60) (`L55-L60, L91-L98`) — `proven_root` omits `depth >= KEY_BITS` in Loop 1 (contrast `walk.rs:586`) and invokes `key_bit(&key, *depth)` in Loop 2 before root comparison
- [`crates/traidag/src/patricia/mod.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/patricia/mod.rs#L305-L308) (`L305-L308`) — `key_bit` indexes `key[usize::from(bit / 8)]` (`key[48]` on `&[u8; 48]`), panicking unconditionally when `bit >= 384`
- [`crates/traidag/src/cut/snapshot_bridge/codec.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/cut/snapshot_bridge/codec.rs#L143-L151) (`L143-L151, L173-L185`) — `verify_link` invokes `committee_from_witness` -> `StateMap::verify` before verifying `target_certificate` or `bridge_certificate`
- [`Cargo.toml`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/Cargo.toml#L89-L93) (`L89-L93`) — `[profile.release]` compiles production binaries with `panic = "abort"`

## Root Cause & Invariant Violation

`Proof::decode` allows a `Node::Extension` to advance `depth` to `KEY_BITS` (`384`) while decoding `Node::Branch { depth }` with an unchecked `u16`. `proven_root()` omits the `depth >= KEY_BITS` guard in its first loop (unlike `crates/traidag/src/patricia/walk.rs:586`) and calls `key_bit(&key, *depth)` in its second loop before `verify_proof()` checks root equality. When `*depth == 384`, `key_bit` performs an out-of-bounds read at `key[48]` on `&[u8; 48]`. Because release builds compile with `panic = "abort"`, any panicking verification immediately terminates the `tenraid` process with `SIGABRT`. In `cut/snapshot_bridge/codec.rs:143-151`, `verify_link` invokes `committee_from_witness` -> `StateMap::verify` prior to verifying `target_certificate` or `bridge_certificate`, making the unguarded proof path reachable from untrusted P2P `SnapshotBridge` responses as well as bootstrap, `FinalityTracker`, and WASM/RPC UTXO proof verification. Sibling bounds omissions also exist in `patricia/node.rs:145-154` (`decode_branch`) and `patricia/overlay.rs:102-110` (`PatriciaOverlay::get`).

## Impact

Untrusted Patricia proofs delivered over public P2P (`SnapshotBridge`), bootstrap providers, or RPC proof endpoints can deterministically abort live mainnet `tenraid` processes (including validators and full nodes) without stake, coins, or valid quorum signatures, creating severe consensus availability risk.

## Defensive Remediation

1. Reject `depth >= KEY_BITS` with `Err(MapError::DepthOutOfRange)` in `Proof::decode` (`patricia/proof.rs:144`) and `decode_branch` (`patricia/node.rs:149`).
2. Add `depth >= KEY_BITS` checks to `proven_root` (`patricia/verify.rs:56`) and `PatriciaOverlay::get` (`patricia/overlay.rs:102`), and reject `Node::Extension` reaching `KEY_BITS` unless immediately followed by `Node::Leaf`.
3. Add regression tests asserting that proofs with `Branch { depth: 384 }` return `Err` / `false` cleanly without panicking.
