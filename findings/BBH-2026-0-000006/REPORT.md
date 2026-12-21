# [BBH-2026-0-000006] `ledger`: Signed `int64` vs Unsigned EasyFL `FrozenCoverageBound` Differential Bypasses `CheckFrozenCoverageBound` and Inflation Bounds

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only root-cause analysis, isolated unit-level regression tests, and remediation guidance—no live-network attack scripts.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000006` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L1` (Host Go vs. Embedded EasyFL VM Semantics) |
| **Network Scope** | Pre-launch test network & folded-genesis ledgers |

## Affected Code

- [`ledger/amounts.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/amounts.go#L115-L174) (`Amount`, `FrozenCoverageBound`, `FrozenCoverageAt`)
- [`ledger/def/amounts.easyfl`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/def/amounts.easyfl#L25-L45) (`frozenCoverageBound`, `frozenCoverageAt`)
- [`ledger/transaction/frozen_coverage_bound.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/transaction/frozen_coverage_bound.go#L25-L38) (`CheckFrozenCoverageBound`)
- [`ledger/transaction/issuance_bound.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/transaction/issuance_bound.go#L27-L70) (`CheckIssuanceBound`)
- [`ledger/chain.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/chain.go#L246-L300) (`evalEnforceFrozenCoverageOnNonDelegationChain`)

## Root Cause

1. **Signed vs. Unsigned Differential on `AmountIndexFrozenCoverageBound`**:
   - `AmountsFromBytes` (`ledger/amounts.go:212`) accepts any 0..8 byte `uint64` per cell, including `bound >= 2^63` (e.g., `0xffffffffffffffff`).
   - **Go host**: `Amount(AmountIndexFrozenCoverageBound)` casts `uint64` to `int64` (`-1`), so `FrozenCoverageBound()` returns `-1`. For every epoch `i >= 0`, `int(i) >= -1` is `true`, so `FrozenCoverageAt(i)` and `VectorElement(3+i)` return `0`.
   - **EasyFL VM**: `frozenCoverageAt` uses unsigned big-endian `lessOrEqualThan(frozenCoverageBound($0), uint8Bytes($1))`. Because `0xffffffffffffffff <= i` is `false` for all `i`, EasyFL reads and trusts the raw cell value at `AmountIndexFrozenCoverage` (`F`), while Go reads `0` everywhere.
2. **Policy Guard Interactions**:
   - `CheckFrozenCoverageBound` reads `succ.Output.FrozenCoverage(0)` (`0 <= 0` → returns `nil`), and `evalEnforceFrozenCoverageOnNonDelegationChain` sees `0 == 0` on non-origin sequencer outputs.
   - `CheckIssuanceBound` sums balances of all consumed inputs (including non-chained liquid `sigLock` inputs) without requiring cross-slot chain continuity, and still adds the pre-Upgrade-9 `BranchInflationBonusBase` (`5 PROX`) rather than Upgrade 9's `1 PROX` bonus.
   - On folded-genesis ledgers (`FoldedUpgrades() > 0`), hardcoded `FromSlot` constants (`IssuanceBoundFromSlot = 263900`, `FrozenCoverageBoundFromSlot = 275500`, `DelegationStateCheckFromSlot = 271921`, `DepositExemptOutputCostFromSlot = 372000`) disable these Go guards during early slots.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) and [`verification/repro_test.go`](./verification/repro_test.go) confirming Go reads `0` while EasyFL evaluates `1_000_000_000_000` on the exact same `Amounts` tuple.

## Defensive Remediation

1. Enforce `0 <= bound <= maxFrozenEpochs` in `AmountsFromBytes` / `validateOutputs` (rejecting any cell `>= 2^63` in `AmountIndexFrozenCoverageBound` and changing `FrozenCoverageBound()` to return `uint64`).
2. Update `CheckIssuanceBound` to count only cross-slot chained inputs toward chain inflation and align the branch bonus bound with Upgrade 9 (`1 PROX`).
3. Gate `IssuanceBoundFromSlot`, `FrozenCoverageBoundFromSlot`, `DelegationStateCheckFromSlot`, and `DepositExemptOutputCostFromSlot` on `FoldedUpgrades() == 0` so folded-genesis ledgers enforce them from slot `0`.
4. Extend `CheckFrozenCoverageBound` to check all epoch cells `0..maxFrozenEpochs-1`, not only cell `0`.
