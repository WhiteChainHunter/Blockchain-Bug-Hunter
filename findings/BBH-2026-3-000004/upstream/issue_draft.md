### Summary

While reviewing `ledger/` and `ledger/base/` at `v1.9.6` (`a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945`), we found three low-severity arithmetic / boundary inconsistencies worth hardening:

- **Reference ID**: `BBH-2026-3-000004` (`S3` — Low, defensive hardening)
- **Full Advisory & Tests**: [Blockchain-Bug-Hunter / `BBH-2026-3-000004`](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter/blob/main/findings/BBH-2026-3-000004/REPORT.md)

### Root Cause

1. **Off-by-one signed underflow check in `Amounts.AddToVector`** ([`ledger/amounts.go#L196-L205`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/amounts.go#L196-L205)):
   - For `v < 0`, `overflowThreshold := math.MaxInt64 - v` overflows `int64` to `math.MinInt64 - v - 1` (off by 1 from `math.MinInt64 - v`).
   - When `v == -1` and `vect[i] == math.MinInt64`, `AddToVector` returns `overflow = false` while `vect[i]` silently wraps to `math.MaxInt64`. (Latent under current supply bounds.)

2. **Off-by-one index bound in `base.NewOutputID`** ([`ledger/base/id.go#L291-L298`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/base/id.go#L291-L298)):
   - `if int(idx) > id.NumProducedOutputs()` permits `idx == id.NumProducedOutputs()` with `err == nil`, producing an `OutputID` for which `oid.Valid()` returns `false`.
   - Also in `ledger/base/id.go`: `OutputIDFromStringDashed` (`#L600`) calls `MustNewOutputID` (panicking instead of returning an error on out-of-range index), and `TransactionHash()` (`#L108`) slices `txid[6:26]` (20 bytes) instead of `txid[6:]` (26 bytes).

3. **`TxSequencerDataBytes` trailing-byte length mismatch** ([`ledger/transaction/parse.go#L215-L216`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/transaction/parse.go#L215-L216) vs [`ledger/txbuildercore/library_proof.go#L219-L222`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/txbuildercore/library_proof.go#L219-L222)):
   - `parseSequencerData` accepts `len(seqData) >= 2`, whereas `VerifyLibraryCommitment` requires exact `len(seqData) == 2`.

### Isolated Offline Reproduction

```go
func TestAddToVectorAndNewOutputID(t *testing.T) {
	a := NewAmounts(0, 0, 0, -1)
	vect := []int64{0, 0, 0, math.MinInt64}
	overflow := a.AddToVector(vect)
	// Observed: overflow == false, vect[3] == math.MaxInt64

	txid := base.RandomTransactionID(false, 1, base.T(10, 1)) // NumProducedOutputs() == 2
	oid, err := base.NewOutputID(txid, 2)
	// Observed: err == nil, oid.Valid() == false
}
```

### Suggested Fix

- In `Amounts.AddToVector`: check `if v >= 0 { if vect[i] > math.MaxInt64-v { overflow = true } } else { if vect[i] < math.MinInt64-v { overflow = true } }`.
- In `ledger/base/id.go`: change `>` to `>=` in `NewOutputID`, return `err` in `OutputIDFromStringDashed`, and slice `txid[6:]` in `TransactionHash()`.
- Enforce exact `SequencerDataLen == 2` consistently across transaction parsing and `VerifyLibraryCommitment`.

---
*Submitted constructively by [WhiteChainHunter / Blockchain-Bug-Hunter](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter).*
