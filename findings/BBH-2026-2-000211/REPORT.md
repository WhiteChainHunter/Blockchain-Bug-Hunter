# [BBH-2026-2-000211] anchors / iriumd: anchor checkpoint enforcement gaps (post-connect check without rollback & height > anchor bypass) plus ssh-keygen namespace replay and predictable /tmp files

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000211` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L8, L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/anchors.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/anchors.rs#L147-L158, L291-L297) — `verify_anchor_signatures` trusting untrusted `sig.namespace` + predictable `/tmp/irium-anchor-*` files; `is_chain_valid` returning `true` for all `height > anchor.height`
- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L16280, L16802) — `submit_block_extended` & `submit_block` calling `anchors.is_chain_valid` after `connect_block` without rolling back on failure

## Root Cause & Invariant Violation

(1) `connect_block` does not enforce anchors internally, and `iriumd`'s `submit_block`/`submit_block_extended` invoke `anchors.is_chain_valid` *after* `connect_block` has already mutated chain state without disconnecting the block on failure; furthermore `AnchorManager::is_chain_valid` returns `true` for any height `> anchor.height` without verifying the chain passed through `anchor.hash`. (2) `verify_anchor_signatures` passes untrusted `-n &sig.namespace` from JSON to `ssh-keygen -Y verify` instead of a hardcoded domain string and writes predictable `/tmp/irium-anchor-<nanos>.{payload,sig}` files without `O_EXCL` while ignoring write errors.

## Impact

Blocks conflicting with anchors can remain connected in memory via RPC paths, alternate chains past anchor heights pass `is_chain_valid`, SSH signatures from unrelated namespaces (e.g., `git`/`file`) can be replayed, and predictable `/tmp` paths expose multi-user hosts to symlink/TOCTOU races.

## Offline Verification

Verified directly in `src/anchors.rs:147-158, 291-297` and `src/bin/iriumd.rs:16280, 16802`.

## Defensive Remediation

Verify anchors inside `connect_block` before state mutation; verify ancestor hash at `anchor.height` inside `is_chain_valid`; hardcode `-n irium-anchors` in `verify_anchor_signatures`; use `tempfile::NamedTempFile` (`O_EXCL`, `0600`) with checked error handling.
