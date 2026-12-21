# Offline Verification — BBH-2026-3-000002

- **Target**: `lunfardo314/proxima @ a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`)
- **Command**: `go test -v -count=1 -run TestBBH_ScanStateSelfDeadlock ./ledger/multistate`

## Observed Output

```text
=== RUN   TestBBH_ScanStateSelfDeadlock
    repro_test.go:27: CONFIRMED: Readable.ScanState() deadlocked (>500ms) re-acquiring r.mutex.Lock() inside IterateUTXOs
--- PASS: TestBBH_ScanStateSelfDeadlock (0.58s)
PASS
ok  	github.com/lunfardo314/proxima/ledger/multistate	0.591s
```
