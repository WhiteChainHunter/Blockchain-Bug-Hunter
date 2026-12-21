# [BBH-2026-0-000007] `ledger`: Missing `StemAccountID` (`0x00`) Validation on Produced Stem Outputs Causes `GetStemOutput()` Panic and DB Crash-Loop

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only root-cause analysis, isolated unit-level regression tests, and remediation guidance.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000007` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L1`, `L4` (Output Validation & State Index Invariants) |
| **Network Scope** | Pre-launch test network & folded-genesis ledgers |

## Affected Code

- [`ledger/constraints_serde.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/constraints_serde.go#L365-L366) (`LockFromOutputElementsWithLib`)
- [`ledger/transaction/validate.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/transaction/validate.go#L267-L284) (`validateOutputs`)
- [`ledger/multistate/sugared.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/sugared.go#L308-L320) (`GetStemOutput`)

## Root Cause

Every committed branch state assumes the trie's `TriePartitionControllers` index contains **exactly one** record under `StemAccountID` (`0x00`), asserted unconditionally by `SugaredStateReader.GetStemOutput()` (`util.Assertf(len(oData) == 1, ...)`).

While `validateOutputs` forbids non-stem outputs (`i != stemOutputIdx`) from carrying `StemAccountID`, neither `LockFromOutputElementsWithLib` (`case StemLockName:` ignores `values`), nor `validateOutputs`, nor EasyFL `stemLock` requires the produced stem output (`i == stemOutputIdx`) to actually include `StemAccountID` (`0x00`) in its slot-1 `IndexValues` tuple.

If a produced branch stem omits `0x00` from `IndexValues`, committing the branch deletes the predecessor stem's `0x00` index entry and inserts zero new entries. Any subsequent `GetStemOutput()` call (including on node restart reading persisted roots) panics with `found 0`.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) and [`verification/repro_test.go`](./verification/repro_test.go).

## Defensive Remediation

1. In `LockFromOutputElementsWithLib` (`case StemLockName:`) and `validateOutputs` (when `i == stemOutputIdx`), require exact `len(values) == 1 && bytes.Equal(values[0], StemAccountID)`.
2. Enforce the same slot-1 invariant inside `stemLock` EasyFL in the next library upgrade.
