# [BBH-2026-2-000126] xelis_daemon: Mempool clean_up partial AccountCache desync, unsorted try_add_back_txs nonce drops on reorg, and inverted !orphan_event_tracked guard

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000126` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_daemon/src/core/mempool.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/core/mempool.rs#L520-L556, L639-L681) — `try_add_back_txs` unsorted re-insertion & `clean_up` only re-verifying `first_tx`
- [`xelis_daemon/src/core/blockchain.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/core/blockchain.rs#L2989-L3015) — Inverted `if !orphan_event_tracked` condition at L2999

## Root Cause & Invariant Violation

1. When an alternative TX advances `cache.min`, `clean_up` re-verifies only `first_tx` without refreshing `cache.balances`/`multisig` or re-verifying `TX_2..TX_n`.
2. `try_add_back_txs` re-inserts orphaned/cached TXs without sorting by ascending nonce.
3. `blockchain.rs:2999` checks `if !orphan_event_tracked` instead of `if orphan_event_tracked`, silently dropping orphan events when clients ARE subscribed.

## Impact

Valid chained TXs are dropped during reorgs, stale invalid chains linger after nonce replacements, and subscribed wallets never receive `TransactionOrphaned` notifications.

## Offline Verification

Verified in `mempool.rs:520-556, 639-681` and `blockchain.rs:2999` on both `master` and `dev` (`d4486297`).

## Defensive Remediation

Re-verify the entire remaining nonce chain in ascending order on replacement in `clean_up`; sort by `tx.get_nonce()` in `try_add_back_txs`; invert `if !orphan_event_tracked` to `if orphan_event_tracked` at `blockchain.rs:2999`.
