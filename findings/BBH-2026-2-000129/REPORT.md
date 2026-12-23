# [BBH-2026-2-000129] xelis_wallet: concurrent multi-asset nonce regression, contract-transfer double-counting, malicious-daemon infinite sync loops, non-CT BasicAuth & non-atomic set_password

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000129` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_wallet/src/network_handler.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_wallet/src/network_handler.rs#L565-L676, L950-L958, L1380-L1529) — Per-task copied `highest_nonce`, duplicate `handle_contracts_outputs` `+=`, and unbounded `previous_topoheight`/`get_account_assets` loops
- [`xelis_wallet/src/wallet.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_wallet/src/wallet.rs#L804-L846, L990-L1061) — Non-atomic 4-write `set_password` & stable-reference mismatch when `output_topoheight > stable_topoheight`
- [`xelis_wallet/src/api/server/rpc_server.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_wallet/src/api/server/rpc_server.rs#L102-L113) — Short-circuiting `!=` BasicAuth comparison without rate limiting

## Root Cause & Invariant Violation

`sync_new_blocks` copies `Option<u64>` per concurrent asset task so an older asset task can overwrite a newer storage nonce; subscribing to both `on_block_ordered` and `on_contract_transfers` double-adds contract transfer amounts (`+=`); sync loops never validate `previous_topoheight < block_topoheight` or bounded `get_account_assets` progress; `WalletRpcServer::authenticate` uses non-constant-time string comparison; and `set_password` writes salt/config/master_key in 4 separate non-atomic sled inserts.

## Impact

Multi-asset wallets regress nonces and double-count contract payouts; untrusted daemons hang wallet sync forever; crash mid-`set_password` permanently bricks wallet decryption.

## Offline Verification

Verified in `network_handler.rs`, `wallet.rs:804-846, 990-1061`, and `rpc_server.rs:102-113`.

## Defensive Remediation

Share one `Arc<Mutex<Option<u64>>>` and check `nonce > storage.get_nonce()` under write lock; make contract transfer history updates idempotent; enforce strictly decreasing `previous_topoheight` and page caps; use constant-time credential comparison; commit `set_password` atomically via a sled transaction.
