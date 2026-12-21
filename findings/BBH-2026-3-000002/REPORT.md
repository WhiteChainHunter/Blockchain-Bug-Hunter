# [BBH-2026-3-000002] `multistate`: `Readable.ScanState` Unconditionally Self-Deadlocks Inside `IterateUTXOs`; `FetchSummarySupply` Panics on Discontinued Sequencers

> **Defensive Security Notice**: Verified offline with an isolated Go unit test against `lunfardo314/proxima` at commit `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`).

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000002` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L4` (Concurrency & Local Diagnostic Safety) |
| **Mainnet Reachable (Remote)** | No (local CLI / diagnostic utility `proxi db scandb`) |
| **Disclosure Mode** | `public_issue` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Local CLI diagnostic deadlock / panic
- **Trigger Threshold**: Running `Readable.ScanState()` (via `proxi db scandb`) on any state containing a stem or chain output; or calling `FetchSummarySupply` over a slot range containing a sequencer that later discontinued.
- **Estimated Exposure**: None (local diagnostic hang / CLI panic).
- **Recommended Remediation Phase**: `Local-Patch`

## Affected Code

- [`ledger/multistate/scandb.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/scandb.go#L209-L253) (`Readable.ScanState`)
- [`ledger/multistate/state.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/state.go#L650-L654) (`IterateUTXOs`), [`L493`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/state.go#L493) (`GetStem`), [`L463`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/state.go#L463) (`GetUTXOForChainID`)
- [`ledger/multistate/scandb.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/scandb.go#L125-L134) (`FetchSummarySupply`)

## Root Cause

1. **Unconditional Self-Deadlock in `Readable.ScanState()`**:
   - `r.IterateUTXOs(...)` acquires the non-reentrant `r.mutex.Lock()` for the duration of the trie scan (`state.go:651`).
   - Inside its callback, `ScanState()` invokes `r.GetStem()` (`scandb.go:224`) on the stem output and `r.GetUTXOForChainID(chainID)` (`scandb.go:245`) on every chain output. Both methods immediately attempt to acquire `r.mutex.Lock()`, causing a guaranteed single-goroutine deadlock on every valid ledger state (including genesis).
2. **Panic in `FetchSummarySupply` on Discontinued Sequencer**:
   - `scandb.go:127-130` guards `o, err := rdr.GetChainOutputWithID(seqID)` with `if err == nil`, but lines `131-132` immediately call `rdr.GetChainOutputWithID(seqID)` a second time and unconditionally assert `util.AssertNoError(err)`, panicking whenever a sequencer that produced branches earlier in the range has discontinued by `branchData[0]`.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) and [`verification/repro_test.go`](./verification/repro_test.go). Executed offline via `go test -v ./ledger/multistate`, confirming `Readable.ScanState()` deadlocks immediately on a clean in-memory genesis state.

## Defensive Remediation

- In `ScanState()`, either call internal unlocked trie-lookup helpers while holding `r.mutex` (consistent with line 234's direct `r.trie.Get(...)`), or collect the stem and chain IDs during `IterateUTXOs` and perform `r.GetStem()` / `r.GetUTXOForChainID()` after iteration returns.
- In `FetchSummarySupply`, remove the redundant lookup and assign `seqInfo.StemInTheHeaviest = o.ID` inside the existing `if err == nil` block.
