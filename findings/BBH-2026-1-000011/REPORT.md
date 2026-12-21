# [BBH-2026-1-000011] `multistate` & `snapshot_restore`: Unlisted Past Upgrade Library Acceptance, Unverified Slot-0 Library, Non-Atomic `DeleteDatabase`, and Single-Source Snapshot Trust

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only root-cause analysis and remediation guidance.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000011` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L2` (Upgrade Library Commitments & Snapshot Restore Trust Chain) |
| **Network Scope** | Pre-launch test network & snapshot-based cold start / recovery |

## Affected Code

- [`ledger/multistate/genesis.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/genesis.go#L275-L280) & [`L345-L357`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/multistate/genesis.go#L345-L357) (`checkStoredUpgrades`, `checkStoredUpgrade`)
- [`ledger/def_upgrade.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/def_upgrade.go#L139-L145) (`FoldedUpgrades`)
- [`core/core_modules/snapshot_restore/snapshot_restore.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/snapshot_restore/snapshot_restore.go#L408-L436) & [`L633-L647`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/snapshot_restore/snapshot_restore.go#L633-L647)
- [`core/core_modules/forward_sync/sync.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/forward_sync/sync.go#L386-L426) (`StartupForkReachable`)
- [`core/core_modules/snapshot_restore/too_old_recovery.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/snapshot_restore/too_old_recovery.go#L214-L219)

## Root Cause

1. **Unlisted past upgrade library accepted without state commitment (`genesis.go:345-356`)**: `checkStoredUpgrade` returns `nil` for any stored library with `listed == false`, `committed == false`, and `slot <= nowSlot`. A snapshot carrying a real state root plus an extra upgrade entry at `Upgrade9Slot + 100 <= slot <= snapSlot` passes `RestoreFromSnapshot` and `InitLedgerFromStore` without matching any `base.UpgradeOutputID(slot)` in the trie.
2. **Slot-0 genesis library skipped (`genesis.go:276`) & negative `FoldedUpgrades` cast (`def_upgrade.go:139`)**: `checkStoredUpgrades` skips `slot == 0` instead of checking it against `base.UpgradeOutputID(0)`, and `FoldedUpgrades` casts `uint64` to `int` without rejecting `< 0` or `> len(ledger.Upgrades)` before slicing `ledger.Upgrades[folded:]`.
3. **Single-source snapshot state root trust & fork trigger (`snapshot_restore.go:408-436`, `sync.go:390-421`, `too_old_recovery.go:214-219`)**: Multi-source voting only checks the public slot-0 genesis hash, then picks the single source advertising the highest `slot` without checking `(BranchID, RootRecord.Root)` agreement across sources; `StartupForkReachable` uses the first reachable source without majority voting.
4. **Destructive `DeleteDatabase` before snapshot verification (`snapshot_restore.go:635-647`)**: `DeleteDatabase(global.MultiStateDBName)` deletes the working local DB before `RestoreFromSnapshot` verifies the trie records and state root, leaving the node without a DB if the snapshot is truncated or corrupt.

## Defensive Remediation

- Require every stored upgrade library with `slot <= latestCommittedSlot` (including `slot == 0`) to match `base.UpgradeOutputID(slot)` in the verified trie state; bounds-check `0 <= folded <= len(ledger.Upgrades)`.
- Restore snapshots into a temporary staging directory, verify trie root and all upgrade commitments, then atomically swap via `os.Rename`.
- Require multi-source majority agreement on `(BranchID, StateRoot)` before adopting a remote snapshot and in `StartupForkReachable` before replacing a local DB.
