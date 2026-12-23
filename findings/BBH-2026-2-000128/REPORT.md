# [BBH-2026-2-000128] xelis_wallet: finalize_unsigned_transaction double-subtracts unconfirmed balance, leaves plaintext/ciphertext desynced, reuses nonce, and breaks non-multisig flows

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000128` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_wallet/src/api/rpc.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_wallet/src/api/rpc.rs#L542-L629) — `build_unsigned_transaction` applying unconfirmed changes early & inverted signature check at L582
- [`xelis_wallet/src/transaction_builder.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_wallet/src/transaction_builder.rs#L114-L133, L157-L198) — `TransactionBuilderState::from_tx` keeping `nonce` (not `+1`) and subtracting ciphertext a second time without updating `balance.amount`

## Root Cause & Invariant Violation

`build_unsigned_transaction` pushes decremented balances into `unconfirmed_balances_cache`. `finalize_unsigned_transaction` then calls `TransactionBuilderState::from_tx`, which sets `state.nonce = tx.get_nonce()` (missing `+ 1`), subtracts `*balance_ct -= ct` a second time without updating `balance.amount`, and persists the corrupted state. Additionally, `rpc.rs:582` rejects all non-multisig unsigned TXs (`params.signatures.is_empty() != unsigned.multisig().is_some()`).

## Impact

Breaks non-multisig offline signing flows and causes subsequent multisig queued transactions to reuse nonces and fail proof verification.

## Offline Verification

Verified in `xelis_wallet/src/api/rpc.rs:542-629` and `transaction_builder.rs:114-133`.

## Defensive Remediation

Defer `unconfirmed_balances_cache` updates until `finalize_unsigned_transaction`, increment `nonce + 1` and synchronize plaintext `balance.amount` in `from_tx`, and check signatures against the wallet's multisig threshold.
