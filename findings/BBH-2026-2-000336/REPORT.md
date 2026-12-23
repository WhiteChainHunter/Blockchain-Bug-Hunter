# [BBH-2026-2-000336] nodeView/mempool: Mempool protocol logic defects (RBF Set.map weight collapse, stale double-spends retained, self-invalidating RBF, exponential updateFamily DFS, stats wipe on invalid tx)

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000336` (Local Audit Ref: `ERGO-22`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L5, L7` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `src/main/scala/org/ergoplatform/nodeView/mempool/ErgoMemPool.scala:109-113, 139-147, 154-157, 196-216, 278, 290, 332`
  - `src/main/scala/org/ergoplatform/nodeView/mempool/OrderedTxPool.scala:252-284` (`updateFamily`)
  - `src/main/scala/org/ergoplatform/nodeView/state/UtxoStateReader.scala:164-172` (`withUnconfirmedTransactions`)
- **Excerpt**:
  ```scala
  // ErgoMemPool.scala:206-211
  if (doubleSpendingWtxs.nonEmpty) {
    val ownWtx = weighted(tx, feeF)
    val doubleSpendingTotalWeight = doubleSpendingWtxs.map(_.weight).sum / doubleSpendingWtxs.size
    if (ownWtx.weight > doubleSpendingTotalWeight) {
      val doubleSpendingTxs = doubleSpendingWtxs.map(wtx => pool.orderedTransactions(wtx)).toSeq

  // ErgoMemPool.scala:139-146
  def removeWithDoubleSpends(txs: TraversableOnce[ErgoTransaction]): ErgoMemPool = {
    txs.foldLeft(this) { case (memPool, tx) =>
      if (memPool.contains(tx.id)) { memPool.removeTxAndDoubleSpends(tx) } else { memPool }
    }
  }
  ```
- **Root Cause**:
  1. **RBF `Set.map` collapse (`ErgoMemPool.scala:208`)**: `doubleSpendingWtxs` is a `Set[WeightedTxId]`; `.map(_.weight)` returns a `Set[Long]`, collapsing duplicate weights before `.sum / doubleSpendingWtxs.size`. Replacing $N$ equal-weight transactions of weight $W$ computes threshold $W / N$, allowing a much lower-fee-rate transaction to evict all $N$ transactions. Also line 210 `pool.orderedTransactions(wtx)` throws `NoSuchElementException` if indices diverge.
  2. **Stale double-spends retained after block apply (`ErgoMemPool.scala:141`)**: `removeWithDoubleSpends` (called by `ErgoNodeViewHolder.updateMemPool`) skips `removeTxAndDoubleSpends(tx)` whenever `tx` itself was not in the local mempool (e.g., private/miner/competing RBF tx), leaving conflicting mempool transactions intact.
  3. **Self-invalidating RBF (`ErgoMemPool.scala:290` + `UtxoStateReader.scala:164-172`)**: `withUnconfirmedTransactions` adds outputs of all pooled transactions without removing spent inputs, so a transaction spending both an input of mempool tx `A` and an output of `A` validates, evicts `A`, and enters the mempool referencing a non-existent box (and existing children of `A` remain orphaned).
  4. **Exponential `updateFamily` DFS (`OrderedTxPool.scala:252-284`)**: Recurses over `parentTxs` with no `visited` set. A 20-layer diamond DAG (40 txs) visits the root $2^{20}$ times, stalling `ErgoNodeViewHolder` for `MaxParentScanTime = 500ms` per tx and multiplying weights until `Long` overflow corrupts priority order.
  5. **Stats wipe on invalid tx (`ErgoMemPool.scala:109-113, 278, 332`)**: Lines 278 and 332 call `this.invalidate(unconfirmedTx)` on transactions never admitted to the pool; `updateStatsOnRemoval` gets `None` from `transactionsRegistry` and resets `MemPoolStatistics` to zero (wiping fee/wait-time estimates).
- **Minimal Fix**: Sum weights over `doubleSpendingWtxs.toSeq.map(_.weight)` (requiring higher rate/total) and use `.flatMap(pool.orderedTransactions.get)`; reject RBF transactions that spend outputs of `doubleSpendingWtxs` (and evict orphaned children); remove the `if (memPool.contains(tx.id))` guard in `removeWithDoubleSpends` so `pool.inputs` conflicts are always purged; rewrite `updateFamily` with BFS + `visited` set and saturating arithmetic; return existing `stats` unchanged when `transactionsRegistry.get(tx.id)` is `None` (and check `durationMinutes >= 0` in `MemPoolStatistics.add`).
