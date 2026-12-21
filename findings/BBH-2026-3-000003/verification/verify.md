# Offline Verification — BBH-2026-3-000003

- **Target**: `lunfardo314/proxima @ a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`)
- **Command**: `go test -v -count=1 -run "TestBBH_ProfitCutUint16Underflow|TestBBH_CalcAdvanceEstimateProfitCutUnderflow" ./api ./proxi/node_cmd/delegate`

## Observed Output

```text
=== RUN   TestBBH_ProfitCutUint16Underflow
    repro_test.go:33: CONFIRMED: profit_cut=1001 produced ShareLeft=65535 (uint16 underflow from 1000-1001)
--- PASS: TestBBH_ProfitCutUint16Underflow (0.08s)
PASS
ok  	github.com/lunfardo314/proxima/api	0.086s

=== RUN   TestBBH_CalcAdvanceEstimateProfitCutUnderflow
    repro_test.go:13: CONFIRMED: calcAdvanceEstimate(1_000_000, profitMarginPml=1001, greedy=false) = 65535000 (65.5x inflation)
--- PASS: TestBBH_CalcAdvanceEstimateProfitCutUnderflow (0.00s)
PASS
ok  	github.com/lunfardo314/proxima/proxi/node_cmd/delegate	0.004s
```
