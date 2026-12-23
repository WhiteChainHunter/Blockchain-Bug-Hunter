# [BBH-2026-3-000132] xelis_common / xelis_daemon: BTreeStore swapped empty-key validators and get_average_block_time_n timestamp underflow / div-by-zero

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000132` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L3, L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_common/src/contract/opaque/storage/btree/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_common/src/contract/opaque/storage/btree/mod.rs#L513, L528, L541, L556) — `btree_store_insert` calling `read_seek_key_bytes` while `btree_store_seek` calls `read_key_bytes`
- [`xelis_daemon/src/core/blockchain.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/core/blockchain.rs#L3433-L3446) — `get_average_block_time_n` unchecked `now_timestamp - count_timestamp` and `/ count`

## Root Cause & Invariant Violation

`btree_store_insert` permits empty keys via `read_seek_key_bytes` while `get`/`delete`/`seek` reject empty keys via `read_key_bytes`. Separately, `get_average_block_time_n` performs unchecked subtraction and division by `count`.

## Impact

Empty keys become orphaned in `BTreeStore` while `seek(b"")` fails; `get_average_block_time_n` can panic or return `~u64::MAX`.

## Offline Verification

Verified in `btree/mod.rs:513-556` and `blockchain.rs:3433-3446`.

## Defensive Remediation

Swap `read_seek_key_bytes` and `read_key_bytes` between `btree_store_insert` (L513) and `btree_store_seek` (L556); guard `count == 0` and use `saturating_sub` in `get_average_block_time_n`.
