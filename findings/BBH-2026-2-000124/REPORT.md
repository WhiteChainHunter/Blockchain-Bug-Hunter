# [BBH-2026-2-000124] xelis_daemon: same-block contract transfer + outgoing TX drops output_balance / BalanceType::Both, invalidating queued chained transactions

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000124` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L2, L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_daemon/src/core/state/chain_state/apply/finalized.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/core/state/chain_state/apply/finalized.rs#L155-L193, L248-L263) — `FinalizedChainState::apply_changes` adding contract transfers onto `final_balance` without copying to `output_balance`

## Root Cause & Invariant Violation

When a sender has an outgoing TX with no incoming TX transfer/refund in the same block, `apply_changes` (`finalized.rs:183-191`) stores `BalanceType::Output` with `output_balance = None`. Later (`L250-263`), contract-to-account transfers mutate `*receiver_balance += *amount` directly on `final_balance` without copying the pre-transfer balance to `output_balance` or switching to `BalanceType::Both`.

## Impact

Any third party triggering a 1-unit contract transfer to a user in the same block as `Tx_1` breaks `Tx_2`'s `CommitmentEqProof` verification against `output_balance`.

## Offline Verification

Verified in `xelis_daemon/src/core/state/chain_state/apply/finalized.rs:155-193, 248-263`.

## Defensive Remediation

Apply `aggregated_transfers` before merging `self.accounts`, or when `Entry::Occupied` sees `BalanceType::Output`, preserve `final_balance` into `output_balance` and switch to `BalanceType::Both` before adding `*amount`.
