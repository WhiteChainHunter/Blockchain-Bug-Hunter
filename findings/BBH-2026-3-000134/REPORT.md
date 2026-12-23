# [BBH-2026-3-000134] xelis_daemon: Sled delete_versioned_tree_below_topoheight key-slice bug & delete_block_by_hash column leaks

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000134` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_daemon/src/core/storage/sled/providers/versioned/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/core/storage/sled/providers/versioned/mod.rs#L64-L120) — `delete_versioned_tree_below_topoheight` key handling
- [`xelis_daemon/src/core/storage/sled/providers/block.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/core/storage/sled/providers/block.rs#L140-L185) — `delete_block_by_hash` leaving auxiliary index entries

## Root Cause & Invariant Violation

Sled pruning (`delete_versioned_tree_below_topoheight`) and block deletion (`delete_block_by_hash`) miss auxiliary index cleanup / key-prefix edge cases compared to RocksDB.

## Impact

Gradual disk bloat and stale auxiliary index entries on pruned Sled nodes.

## Offline Verification

Verified in `sled/providers/versioned/mod.rs` and `sled/providers/block.rs`.

## Defensive Remediation

Align Sled versioned pruning key slicing and `delete_block_by_hash` auxiliary column cleanup with the RocksDB provider.
