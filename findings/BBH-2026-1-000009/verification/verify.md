# Offline Verification — BBH-2026-1-000009

- **Target**: `lunfardo314/proxima @ a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`)
- **Method**: First-hand source-code audit of `core/vertex/past_cone.go` (`sharedPart` L1530-L1553 and `DAGDeltaValues` L1750-L1788) combined with EasyFL chain/sequencer rules (`chain.easyfl:96`, `upgrade7.easyfl:257-277`) and `ledger/oracle/oracle.go:174-185`.

## Key Observations Confirmed

1. `sharedPart` populates `latest[*seqID]` without checking whether `consumersOf[vid][seqIdx]` is empty (discontinued chains remain in `latest`), and `if ... || ownFinal(vid) { continue }` causes `latest` to retain a spent predecessor of `ownFinal`.
2. `DAGDeltaValues` populates `latest[*p]` only for milestones with `len(pairs) > 0` without checking whether `seqOut` is still unspent at the end of the past cone, and `oracle.Build` sums `d.Capital` across all distinct `SequencerID` entries.
