# [BBH-2026-2-000209] chain: consensus transaction validation omits tx.locktime enforcement and accepts zero-input non-coinbase transactions in blocks

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000209` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L4` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L4183-L4199) — `validate_transaction` (mempool path) rejecting empty inputs while omitting `tx.locktime` checks
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L4201-L4284) — `validate_transaction_internal` (block path) omitting both `tx.locktime` enforcement and `tx.inputs.is_empty()` rejection

## Root Cause & Invariant Violation

Although `tx.locktime` is serialized and committed in `signature_digest`, neither `validate_transaction` nor `validate_transaction_internal` ever checks `tx.locktime` against block height or timestamp. Additionally, `validate_transaction` rejects `tx.inputs.is_empty()` (line `4187`), whereas `validate_transaction_internal` (line `4201`) omits this check, allowing blocks to contain zero-input non-coinbase transactions.

## Impact

Pre-signed timelocked transactions (refunds, payment channels, scheduled payouts) can be mined immediately before their `locktime` matures, and zero-input transactions cause mempool/block validation divergence and zero-fee block bloat.

## Offline Verification

Verified directly in `src/chain.rs:4183-4284`.

## Defensive Remediation

Enforce Bitcoin-standard `nLockTime` finality (`tx.locktime == 0 || all inputs have sequence == 0xffff_ffff || locktime < threshold`, using height for `< 500_000_000` and MTP/block time for `>= 500_000_000`), reject `tx.inputs.is_empty()` in `validate_transaction_internal`, and migrate `input_total`/`output_total` to checked `u64` arithmetic.
