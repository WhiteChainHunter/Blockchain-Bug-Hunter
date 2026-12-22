# [BBH-2026-2-000081] noid_rpc: external mining RPC predictable template_id, pre-PoW template destruction, and single-slot lockout enable griefing and prover CPU DoS

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000081` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_rpc/src/server.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_rpc/src/server.rs#L462-L476) — `reserve_preparation` sequential `next_sequence` template ID
- [`noid_rpc/src/server.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_rpc/src/server.rs#L529-L555) — `begin_proving` consuming sole `Ready` slot before PoW validation
- [`noid_rpc/src/server.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_rpc/src/server.rs#L2575-L2615) — `submit_block` calling `begin_proving` before `validate_pow`

## Root Cause & Invariant Violation

`template_id` is derived from startup timestamp + incrementing counter (`1, 2, 3, ...`), and `submit_block` calls `begin_proving` — consuming the sole `Ready` template slot — **before** calling `validate_pow`. Submitting an invalid nonce destroys the proven template immediately and bypasses the 30-second TTL throttle, allowing rapid repeated `HistoryStep` proving.

## Impact

Enables work-destruction griefing in shared-key `--mode extminer` pools and prover CPU exhaustion.

## Offline Verification

Verified directly at `noid_rpc/src/server.rs:462-555, 1515-1516, 2575-2615`.

## Defensive Remediation

Generate 128-bit `OsRng` `template_id`s, run `validate_pow` while inspecting `Ready` under lock prior to consuming the slot, and allow multiple workers to share the immutable `Ready` template.
