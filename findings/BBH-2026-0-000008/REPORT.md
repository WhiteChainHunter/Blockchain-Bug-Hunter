# [BBH-2026-0-000008] `multistate`: `mutationDelChain.timestamp()` Calls `base.T(0xffffffff, 0xff)` Causing Unconditional Panic in `Mutations.Lines()`

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only root-cause analysis, isolated unit-level regression tests, and remediation guidance.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000008` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L4` (Fault Isolation & Diagnostic Logging Safety) |
| **Network Scope** | Pre-launch test network & all node deployments |

## Affected Code

- [`ledger/multistate/mutate.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/mutate.go#L151-L157) (`mutationDelChain.timestamp`) & [`L207-L223`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/mutate.go#L207-L223) (`Mutations.Lines`)
- [`ledger/base/ledger_time.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/base/ledger_time.go#L20-L54) (`base.T`)
- [`core/attacher/check.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/attacher/check.go#L213-L219) (`enforceStemValues`)
- Additional error-logging callers: `core/attacher/wrapup.go:172`, `core/core_modules/branches/branches.go:573`, `ledger/multistate/state.go:793`

## Root Cause

`mutationDelChain.timestamp()` returns `base.T(0xffffffff, 0xff)`, passing tick `255` (`0xff`) into `base.T`, which unconditionally asserts `t <= MaxTickValue` (`0x7f` = 127) and panics.

Whenever `Mutations.Lines()` sorts a mutation set containing at least two entries with `sortOrder() == 3` (two `DELCH` records, or one `DELCH` and one `DELTX` record), `sort.Slice` invokes `mutClone[i].timestamp()` and panics. Because `enforceStemValues` (`core/attacher/check.go:218`) calls `muts.Sort().Lines("      ")` when logging a `BaselineRoot` mismatch (which is unconstrained on `DAGDeltaData`) before the health gate, and `startMilestoneAttacher` handles panics via `global.ReportPanic` → `log.Fatalf` (`os.Exit(1)`), this violates `check.go:112`'s explicit invariant that a stem-value mismatch must never halt the node.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) and [`verification/repro_test.go`](./verification/repro_test.go).

## Defensive Remediation

- Change `mutationDelChain.timestamp()` in `ledger/multistate/mutate.go:156` to `base.T(base.MaxSlot, base.MaxTickValue)` (or give `mutationDelChain` a distinct `sortOrder() == 4` and tie-break by `ChainID` bytes).
- Add a CI unit test calling `Mutations.Lines()` with multiple `DELCH` and `DELTX` entries.
