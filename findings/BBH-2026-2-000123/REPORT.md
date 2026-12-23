# [BBH-2026-2-000123] xelis_daemon: cache-poisoning abort (BlockchainError::NoContractBalance) in get_contract_balance_for_gas when XELIS_ASSET is cached as None

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000123` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L3, L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_daemon/src/core/state/chain_state/apply/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/core/state/chain_state/apply/mod.rs#L405-L431, L776) — `get_contract_balance_for_gas` returning `NoContractBalance` on `Entry::Occupied(None)`
- [`xelis_common/src/contract/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_common/src/contract/mod.rs#L2386-L2400, L2901-L2919) — `get_balance_from_cache` inserting `None` vs `get_mut_balance_for_contract` using `get_or_insert`

## Root Cause & Invariant Violation

When `XELIS_ASSET` is absent from `cache.balances` (`Entry::Vacant`), `get_contract_balance_for_gas` initializes `(VersionedState::New, 0)`. However, if an earlier same-block TX queried `get_contract_balance_for_asset(C, XELIS_ASSET)` on a contract with no stored XEL balance, `get_balance_from_cache` caches `XELIS_ASSET => None`, causing `get_contract_balance_for_gas` to hit `Entry::Occupied(None)` and return `Err(BlockchainError::NoContractBalance)`.

## Impact

Permissionless same-block reads of `get_contract_balance_for_asset` can convert a graceful `balance == 0` skip into a hard `BlockchainError::NoContractBalance` abort during scheduled/block-end execution or gas refunds.

## Offline Verification

Verified in `apply/mod.rs:405-431` on both `master` (`db59b5c`) and `dev` (`d4486297`).

## Defensive Remediation

Replace `.as_mut().ok_or_else(|| BlockchainError::NoContractBalance)?` at `apply/mod.rs:417-419` with `.get_or_insert((VersionedState::New, 0))`.
