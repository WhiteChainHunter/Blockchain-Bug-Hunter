# Offline Verification — BBH-2026-0-000007

- **Target**: `lunfardo314/proxima @ a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`)
- **Command**: `go test -v -count=1 -run TestBBH_StemLockAllowsEmptyIndexValues ./ledger`

## Observed Output

```text
=== RUN   TestBBH_StemLockAllowsEmptyIndexValues
    repro_test.go:19: CONFIRMED: LockFromOutputElementsWithLib accepts StemLock with empty IndexValues (missing StemAccountID 0x00)
--- PASS: TestBBH_StemLockAllowsEmptyIndexValues (0.22s)
PASS
ok  	github.com/lunfardo314/proxima/ledger	0.447s
```
