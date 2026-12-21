# Offline Verification — BBH-2026-0-000006

- **Target**: `lunfardo314/proxima @ a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`)
- **Command**: `go test -v -count=1 -run TestBBH_FrozenCoverageBoundSignedUnsignedSplit ./ledger`

## Observed Output

```text
=== RUN   TestBBH_FrozenCoverageBoundSignedUnsignedSplit
    repro_test.go:44: CONFIRMED: Go FrozenCoverageAt(0)=0 vs EasyFL frozenCoverageAt=1000000000000 (bound raw=0xffffffffffffffff)
--- PASS: TestBBH_FrozenCoverageBoundSignedUnsignedSplit (0.22s)
PASS
ok  	github.com/lunfardo314/proxima/ledger	0.447s
```
