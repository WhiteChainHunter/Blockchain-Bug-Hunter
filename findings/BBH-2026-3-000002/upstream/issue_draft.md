### Summary

While reviewing `ledger/multistate` at `v1.9.6` (`a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945`), we found two local diagnostic bugs in `ledger/multistate/scandb.go`:

- **Reference ID**: `BBH-2026-3-000002` (`S3` — Low, local diagnostic CLI)
- **Full Advisory & Test**: [Blockchain-Bug-Hunter / `BBH-2026-3-000002`](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter/blob/main/findings/BBH-2026-3-000002/REPORT.md)

### Root Cause

1. **Unconditional self-deadlock in `Readable.ScanState()`** ([`ledger/multistate/scandb.go#L209-L253`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/scandb.go#L209-L253)):
   - `r.IterateUTXOs(...)` holds the non-reentrant `r.mutex.Lock()` for the entire iteration ([`state.go#L651`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/state.go#L651)).
   - Inside the callback, lines 224 and 245 call `r.GetStem()` and `r.GetUTXOForChainID(chainID)`, both of which attempt to acquire `r.mutex.Lock()`, causing an immediate self-deadlock on any state containing a stem or chain output (affecting `proxi db scandb`).

2. **Panic in `FetchSummarySupply` on discontinued sequencers** ([`ledger/multistate/scandb.go#L127-L133`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/scandb.go#L127-L133)):
   - Line 128 guards `o, err := rdr.GetChainOutputWithID(seqID)` with `if err == nil`, but lines 131–132 repeat the exact same lookup and call `util.AssertNoError(err)`, panicking if a sequencer active earlier in the range has discontinued by `branchData[0]`.

### Isolated Offline Reproduction

```go
func TestScanStateDeadlock(t *testing.T) {
	ledger.InitWithTestingLedgerData()
	store := common.NewInMemoryKVStore()
	_, root := InitStateStoreFromGlobals(store)
	rdr := MustNewReadable(store, root)

	done := make(chan struct{})
	go func() {
		_ = rdr.ScanState()
		close(done)
	}()
	select {
	case <-done:
		// expected after fix
	case <-time.After(500 * time.Millisecond):
		t.Fatal("Readable.ScanState() deadlocked re-acquiring r.mutex.Lock()")
	}
}
```

### Suggested Fix

- In `ScanState()`, either check the stem/chain index via unlocked internal helpers (or `r.trie.Get`, as line 234 already does) or perform the `GetStem()` / `GetUTXOForChainID()` checks after `IterateUTXOs` returns.
- In `FetchSummarySupply`, remove the duplicate lookup at lines 131–132 and set `seqInfo.StemInTheHeaviest = o.ID` inside the `if err == nil` branch.

---
*Submitted constructively by [WhiteChainHunter / Blockchain-Bug-Hunter](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter).*
