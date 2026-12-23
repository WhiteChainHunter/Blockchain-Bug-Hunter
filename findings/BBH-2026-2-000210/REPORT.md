# [BBH-2026-2-000210] mempool / p2p: zero-input zero-fee garbage header batches permanently censor BTC/LTC SPV relay mempool slot; P2P skips double-spend check, relays Inv for rejected txs, and persists unbounded RelayAddress

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000210` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L6, L7` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/mempool.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/mempool.rs#L254-L295, L408-L424) — `add_transaction_with_priority` 1-pending-batch slot and unbounded `record_relay_address`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L5793-L5825, L6857-L6864) — `validate_output` syntax-only check and `classify_tx_priority` granting `ZeroFeeAllowed`
- [`src/p2p.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/p2p.rs#L6777-L6909, L6978-L7004, L9494-L9673) — P2P `MessageType::Tx` omitting `find_conflicting`, broadcasting `Inv` even on rejection, and unbounded `RelayAddress`
- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L14028-L14054) — `get_block_template` skipping unlinked relay batches while leaving them pinned in mempool

## Root Cause & Invariant Violation

(1) `validate_output` checks only syntax on `BtcHeaderBatch`/`LtcHeaderBatch` (not PoW or parent linkage), `classify_tx_priority` grants `ZeroFeeAllowed`, and `mempool.rs:273-294` permits only one pending BTC and one pending LTC batch (`duplicate_btc_header_batch_pending`), while `get_block_template` skips unlinked batches without evicting them. (2) P2P `MessageType::Tx` skips `find_conflicting(&tx)` and broadcasts `Inv(txid)` even when mempool admission returns `Err`. (3) `MessageType::RelayAddress` appends arbitrary unbounded strings to `entry.relay_addresses` and rewrites `pending.json` non-atomically.

## Impact

An unauthenticated peer with zero IRM can permanently occupy every node's BTC and LTC relay mempool slot with unmineable dummy batches, flood mempools with conflicting spends, amplify rejected tx announcements, and bloat `pending.json`.

## Offline Verification

Verified directly in `src/mempool.rs:254-295, 408-424`, `src/chain.rs:5793-5825, 6857-6864`, `src/p2p.rs:6777-7004, 9494-9673`, and `src/bin/iriumd.rs:14028-14054`.

## Defensive Remediation

Dry-run `apply_btc_header_batch`/`apply_ltc_header_batch` before mempool admission (and evict invalid batches from mempool); reject `tx.inputs.is_empty()`; call `find_conflicting` on P2P ingress and emit `Inv` only on `Ok`; bound and validate `relay_addresses` with atomic persistence.
