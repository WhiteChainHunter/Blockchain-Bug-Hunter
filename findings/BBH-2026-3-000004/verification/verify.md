# Offline Verification — BBH-2026-3-000004

- **Target**: `lunfardo314/proxima @ a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`)
- **Command**: `go test -v -count=1 -run "TestBBH_AddToVectorSignedUnderflowOffByOne|TestBBH_NewOutputIDOffByOne" ./ledger`

## Observed Output

```text
=== RUN   TestBBH_AddToVectorSignedUnderflowOffByOne
    repro_test.go:18: CONFIRMED: AddToVector(MinInt64 + (-1)) returned overflow=false, vect[3]=9223372036854775807 (wrapped to MaxInt64)
--- PASS: TestBBH_AddToVectorSignedUnderflowOffByOne (0.00s)
=== RUN   TestBBH_NewOutputIDOffByOne
    repro_test.go:27: CONFIRMED: NewOutputID(numOutputs=2, idx=2) returned err=<nil>, oid.Valid()=false
--- PASS: TestBBH_NewOutputIDOffByOne (0.00s)
PASS
ok  	github.com/lunfardo314/proxima/ledger	0.002s
```
