# [BBH-2026-3-000032] Off-by-one hardfork/lustration mempool checks, `LinkTx` orphan retention & `txid` collision, `BigRational::new_raw` unreduced fractions, `RustyUtxoIndex` reorg overwrite & rejected-tx broadcast

> **Defensive Security Notice**: This report is based solely on static source-code analysis and isolated offline Rust verification at pinned commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`. It contains no exploit scripts.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000032` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | L1, L4 |
| **Mainnet Reachable** | No *(transition edge / index / mempool hygiene)* |
| **Disclosure Mode** | `public_issue` |
| **Status** | `verified` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Protocol Boundary Off-by-One, Index Reorg Integrity & Relay Hygiene
- **Reachability & Trigger Threshold**: Hardfork activation block boundary (`tip_height` vs `tip_height.next()`), multi-branch reorgs with `utxo_index`, or rejected mempool transaction insertion
- **Estimated Exposure**: Temporary 1-block validation mismatch at hardfork boundary; stale spend-block height in `RustyUtxoIndex`; unnecessary peer notification relay
- **Recommended Remediation Phase**: `Next Release`

## Affected Code

- [`neptune-core/src/application/loops/peer_loop.rs#L2481-L2508`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/application/loops/peer_loop.rs#L2481-L2508) & [`neptune-core/src/state/mod.rs#L483-L486`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/state/mod.rs#L483-L486) (uses `current_block_height` instead of `current_block_height.next()` for `ConsensusRuleSet::infer_from`, and `>` instead of `>=` for `first_lustration_block`)
- [`neptune-mempool/src/transaction_kernel_id.rs#L162-L170`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-mempool/src/transaction_kernel_id.rs#L162-L170) (`LinkTx::txid()` ignores `thruputs`, colliding with a regular `Transaction` sharing the same inner kernel)
- [`neptune-consensus/src/chaintx/link_tx.rs#L57-L62`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-consensus/src/chaintx/link_tx.rs#L57-L62) (`BigRational::new_raw(link_tx_fee.into(), link_tx_size)` bypasses GCD reduction)
- [`neptune-archive/src/rusty_utxo_index.rs#L105-L110`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-archive/src/rusty_utxo_index.rs#L105-L110) & [`neptune-core/src/state/mod.rs#L1138-L1163`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/state/mod.rs#L1138-L1163) (`BlockByIndexSetDigest(Digest)` stores only a single `BlockHeight`, overwritten across forks on reorg-back)
- [`neptune-core/src/application/loops/main_loop.rs#L900-L918`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/application/loops/main_loop.rs#L900-L918) (broadcasts `TransactionNotification` to peers without checking whether `mempool_insert` accepted or rejected the transaction)

## Root Cause & Invariant Violation

1. **Off-by-one hardfork & lustration height checks (`peer_loop.rs:2482, 2496`, `state/mod.rs:485`)**:
   Transactions admitted to the mempool are candidates for inclusion in the *next* block (`current_block_height.next()`), yet `ConsensusRuleSet::infer_from(network, current_block_height)` evaluates rules for the *already mined* tip height. Similarly, `current_block_height > ConsensusRuleSet::first_lustration_block(network)` uses strict `>` rather than `>=`, causing a 1-block discrepancy at activation boundaries.
2. **`LinkTx::txid()` collision & orphan retention (`transaction_kernel_id.rs:162-170`)**:
   `LinkTx::txid()` returns `self.kernel.kernel.txid()` excluding `thruputs`, allowing two distinct `LinkTx` values (or a `LinkTx` and a standard `Transaction`) with different `thruputs` to share the same mempool key; additionally, evicting a predecessor transaction in the mempool can leave dependent `LinkTx` entries orphaned.
3. **`BigRational::new_raw` violates `num_rational` reduced-form invariant (`link_tx.rs:61`)**:
   `num_rational::BigRational::new_raw` documents that callers MUST ensure `gcd(numer, denom) == 1` and `denom > 0`; passing arbitrary `(link_tx_fee, link_tx_size)` violates this invariant (`BigRational::new_raw(4, 2)` leaves `denom = 2`, breaking hash/display/invariant assumptions).
4. **`RustyUtxoIndex` single-height overwrite on reorg (`rusty_utxo_index.rs:109`, `state/mod.rs:1138-1163`)**:
   Unlike `BlocksByAdditionRecord(AdditionRecord)` (which stores `Vec<BlockHeight>`), `BlockByIndexSetDigest(Digest)` maps to a single `BlockHeight`. If an input is spent in fork A at height $h_A$ and later in fork B at height $h_B$, reorging back to fork A leaves `BlockByIndexSetDigest` pointing to $h_B$ (or a non-canonical block), causing wallet spend-block lookups to misreport or panic on unexpected height.
5. **Broadcasting rejected mempool transactions (`main_loop.rs:900-918`)**:
   `mempool_insert(...)` return/insertion events are not inspected before `self.main_to_peer_broadcast(TransactionNotification(...))`, causing the node to re-announce transactions that the mempool rejected (e.g., low fee, conflict, or duplicate).

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) for offline Rust verification confirming `BigRational::new_raw` leaves fractions unreduced, plus exact source-line traces for each item.

## Defensive Remediation

1. Use `current_block_height.next()` for mempool `ConsensusRuleSet::infer_from` and align lustration checks (`>= first_lustration_block`) with `Block::validate`.
2. Domain-separate `LinkTx` mempool keys (incorporating `thruputs` digest) and cascade-evict dependent `LinkTx` children when a predecessor is removed.
3. Replace `BigRational::new_raw(...)` with `BigRational::new(...)` (after checking `link_tx_size > 0`).
4. Change `BlockByIndexSetDigest` value from single `BlockHeight` to `Vec<BlockHeight>` and filter against the canonical archival block MMR on read.
5. Only broadcast `TransactionNotification` in `main_loop.rs:911-918` when `mempool_insert` actually inserted the transaction.

## Timeline

- **2026-12-22**: Identified, verified offline against commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`, and published as a constructive low-severity finding.
