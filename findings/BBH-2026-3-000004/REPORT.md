# [BBH-2026-3-000004] `ledger`: Off-by-One Signed Underflow Check in `Amounts.AddToVector`, `NewOutputID` Bounds, and `TxSequencerDataBytes` Length Mismatch

> **Defensive Security Notice**: Verified offline with isolated Go unit tests against `lunfardo314/proxima` at commit `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`).

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000004` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L1`, `L4` (Arithmetic & Canonical Encoding Hardening) |
| **Mainnet Reachable (Remote)** | Latent / edge-case hardening (wallet proof mismatch on >2-byte `TxSequencerDataBytes`) |
| **Disclosure Mode** | `public_issue` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Arithmetic and canonical encoding hardening
- **Trigger Threshold**: Negative signed vector boundary (`vect[i] = math.MinInt64`, `v = -1`); `NewOutputID` called with `idx == NumProducedOutputs()`; or a branch carrying `len(TxSequencerDataBytes) >= 3`.
- **Estimated Exposure**: None direct (defense-in-depth hardening; non-2-byte `TxSequencerDataBytes` fails wallet `VerifyLibraryCommitment`).
- **Recommended Remediation Phase**: `Local-Patch`

## Affected Code

- [`ledger/amounts.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/amounts.go#L190-L208) (`Amounts.AddToVector`)
- [`ledger/base/id.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/base/id.go#L291-L298) (`NewOutputID`), [`L108`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/base/id.go#L108) (`TransactionHash`), [`L600`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/base/id.go#L600) (`OutputIDFromStringDashed`)
- [`ledger/transaction/parse.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/transaction/parse.go#L215-L216) vs [`ledger/txbuildercore/library_proof.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/txbuildercore/library_proof.go#L219-L222)

## Root Cause

1. **Off-by-one signed underflow check in `Amounts.AddToVector` (`ledger/amounts.go:196-205`)**:
   ```go
   if overflowThreshold := math.MaxInt64 - v; v >= 0 {
       if vect[i] >= overflowThreshold { overflow = true }
   } else {
       if vect[i] < overflowThreshold { overflow = true }
   }
   ```
   When `v < 0`, `math.MaxInt64 - v` itself overflows signed `int64` to `math.MinInt64 - v - 1` (off by 1 from the exact lower bound `math.MinInt64 - v`). For `v = -1` and `vect[i] = math.MinInt64`, `overflowThreshold` wraps to `math.MinInt64`, `vect[i] < overflowThreshold` is `false`, and `vect[i] += v` silently wraps to `math.MaxInt64` while returning `overflow == false`. *(Currently latent on mainnet since negative frozen-coverage magnitudes are bounded by supply `~10^15 << 2^62`.)*
2. **Off-by-one upper bound in `base.NewOutputID` (`ledger/base/id.go:292`)**:
   - Checks `if int(idx) > id.NumProducedOutputs()` instead of `>=`, permitting `idx == id.NumProducedOutputs()` with `err == nil` even though `OutputID.Valid()` (`id.go:419`) considers it invalid. (Similarly, `OutputIDFromStringDashed` at `id.go:600` calls `MustNewOutputID`, panicking instead of returning an error, and `TransactionHash()` at `id.go:108` slices `txid[6:26]` instead of `txid[6:]`.)
3. **Inconsistent `TxSequencerDataBytes` length check (`parse.go:216` vs `library_proof.go:220`)**:
   - `parseSequencerData` uses `MustSequencerDataBytesFromBytes` (accepting `len >= 2`), whereas `txbuildercore.VerifyLibraryCommitment` requires exact `len(seqData) == SequencerDataLen` (`2`). A branch carrying trailing bytes in `TxSequencerDataBytes` is accepted by nodes yet fails wallet library-commitment verification.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) and [`verification/repro_test.go`](./verification/repro_test.go). Both `AddToVector` silent wraparound (`overflow == false`, `vect[3] == math.MaxInt64`) and `NewOutputID(numOutputs=2, idx=2)` (`err == nil`, `oid.Valid() == false`) were confirmed via offline `go test`.

## Defensive Remediation

- In `Amounts.AddToVector`: compute `v >= 0` with `vect[i] > math.MaxInt64 - v` and `v < 0` with `vect[i] < math.MinInt64 - v`.
- In `ledger/base/id.go`: change `int(idx) > id.NumProducedOutputs()` to `int(idx) >= id.NumProducedOutputs()`, return the error in `OutputIDFromStringDashed` instead of panicking, and slice `txid[6:]` in `TransactionHash()`.
- Align `TxSequencerDataBytes` length enforcement between `parseSequencerData` and `VerifyLibraryCommitment` (gated appropriately for historical compatibility if needed).
