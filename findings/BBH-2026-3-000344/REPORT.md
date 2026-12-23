# [BBH-2026-3-000344] nodeView/state (SnapshotsDb): SnapshotsDb.pruneSnapshots deletes subtrees shared with non-latest retained snapshots

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3033](https://github.com/ergoplatform/ergo/issues/3033). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000344` (Local Audit Ref: `ERGO-30`) |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L8` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3033](https://github.com/ergoplatform/ergo/issues/3033)) |

## Technical Details & Defensive Remediation

- **Exact Location & Symbols**:
  - `src/main/scala/org/ergoplatform/nodeView/state/SnapshotsDb.scala:46-93` (`SnapshotsDb.pruneSnapshots`)
  - `src/main/resources/mainnet.conf:93` (`storingUtxoSnapshots = 2`)
- **Root Cause**:
  When pruning old snapshots while retaining `toStore` (default `2`) snapshots (`toLeave = manifests.takeRight(toStore)`), `pruneSnapshots` builds the protected subtree set `lastManifestSubtrees` solely from `manifests.last` (line 48-55) rather than taking the union of subtrees across all manifests in `toLeave`.
- **Concrete Attack Path & Impact**:
  With default `storingUtxoSnapshots = 2`, once 3 snapshots `[S1, S2, S3]` exist, pruning `S1` deletes any subtree unchanged between `S1` and `S2` that was subsequently modified in `S3`. Snapshot `S2` remains advertised in `SnapshotsInfo` (`toLeave`), but peers requesting `S2`'s chunks fail to complete UTXO snapshot downloads.
- **Minimal Remediation**:
  Compute the protected subtree set as the union of `subtreesIds` across every manifest in `toLeave`.
