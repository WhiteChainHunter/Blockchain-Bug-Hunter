# [BBH-2026-3-000133] xelis_wallet: XSWD node_events disconnect task leak, pending-approval disconnect leak, and EncryptedStorage::search_transaction deserializing ciphertext

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000133` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_wallet/src/api/server/xswd_server.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_wallet/src/api/server/xswd_server.rs#L174-L194, L277-L288) — `on_close` never aborting `self.node_events` tasks; dead session inserted if disconnected during prompt
- [`xelis_wallet/src/storage/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_wallet/src/storage/mod.rs#L1063-L1079, L1117, L1285, L1312, L1692) — `search_transaction` parsing `&value` instead of `&decrypted`; `u64::MAX + 1` & trailing gap in `reorder_transactions_indexes`

## Root Cause & Invariant Violation

`XSWDWebSocketHandler::on_close` never cleans up or aborts spawned `self.node_events` tasks for disconnecting apps, and `add_application` inserts already-closed sessions after approval. In `storage/mod.rs:1073`, `search_transaction` calls `TransactionEntry::from_bytes(&value)` on ciphertext instead of `&decrypted`.

## Impact

Repeated XSWD connect/subscribe/disconnect cycles leak tasks and memory indefinitely; `search_transaction` always fails to decode matched entries.

## Offline Verification

Verified in `xswd_server.rs:174-194, 277-288` and `storage/mod.rs:1063-1079, 1692`.

## Defensive Remediation

Abort and remove `self.node_events` entries on `on_close`, check `session.is_closed()` before inserting in `add_application`, parse `&decrypted` at `storage/mod.rs:1073`, and use `saturating_add(1)`.
