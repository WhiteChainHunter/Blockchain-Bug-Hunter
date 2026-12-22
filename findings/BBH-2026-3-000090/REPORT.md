# [BBH-2026-3-000090] noid_chain / noid_rpc: non-canonical trailing bytes in ParanoidReceipt::from_bytes, per-page RPC fee display mismatch, and suffix-apply linkage hardening

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000090` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L4, L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_chain/src/consensus/receipt.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/consensus/receipt.rs#L81-L83) — `bincode::deserialize` allowing trailing bytes
- [`noid_rpc/src/server.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_rpc/src/server.rs#L1343-L1354) — `claimable_fee_for_tx_body` called per physical page instead of per logical group
- [`noid_chain/src/storage/mdbx_context.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/storage/mdbx_context.rs#L1467-L1654) — `apply_verified_recursive_suffix_block` missing internal `prev_block_hash == tip_hash` assertion
- [`noid_chain/src/consensus/difficulty.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/consensus/difficulty.rs#L198) — ASERT `net >= 46` early-return cliff

## Root Cause & Invariant Violation

(1) `ParanoidReceipt::from_bytes` uses default `bincode 1.3` which silently ignores trailing bytes; (2) `getBlockTemplate` computes display `claimable_fees_micronoid` per physical `TxBody` page rather than per logical group (consensus coinbase validation is unaffected); (3) `apply_verified_recursive_suffix_block` relies on callers (`noid_node/src/main.rs:4453-4588`) rather than internally checking `prev_block_hash == tip_hash`.

## Impact

Allows non-canonical receipt hex encodings to pass `verifyReceipt` and over-reports RPC fee display on multi-page blocks.

## Offline Verification

Verified directly at `receipt.rs:81-83`, `noid_rpc/src/server.rs:1343-1354`, `mdbx_context.rs:1467-1654`, and `difficulty.rs:198`.

## Defensive Remediation

Use `bincode::DefaultOptions::new().with_fixint_encoding().reject_trailing_bytes().with_limit(...)`, sum `claimable_fees_micronoid` per logical group, and assert `prev_block_hash == tip_hash` inside `apply_verified_recursive_suffix_block`.
