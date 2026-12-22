# [BBH-2026-3-000030] Archival `blk{N}.dat` crash-recovery brick, `FileRecord::add` min/max typos, unchecked `store_block` `.unwrap()` & RPC `get_aocl_leaf` excludes index `0`

> **Defensive Security Notice**: This report is based solely on static source-code analysis and isolated offline verification at pinned commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`. It contains no exploit scripts.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000030` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | L4 |
| **Mainnet Reachable** | No *(local storage & RPC correctness)* |
| **Disclosure Mode** | `public_issue` |
| **Status** | `verified` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Crash Recovery Durability, Index Metadata Corruption & RPC Correctness
- **Reachability & Trigger Threshold**: Crash between file flush and LevelDB commit on a new `blk{N}.dat`, normal block archival into a file (`>= 3` blocks), or querying AOCL leaf `0`
- **Estimated Exposure**: Node cannot write new blocks without manual file deletion after crash; `FileRecord` metadata silently wrong; AOCL leaf `0` unreachable over RPC
- **Recommended Remediation Phase**: `Next Release`

## Affected Code

- [`neptune-archive/src/archival_state.rs#L639-L695`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-archive/src/archival_state.rs#L639-L695) (crash window between `mmap.flush()` and `block_index_db` write triggers `assert!(block_file.len().is_zero())` on restart; unchecked `.unwrap()` on disk I/O at lines 643, 651, 656, 657, 661, 664, 682, 684, 692)
- [`neptune-archive/src/block_index.rs#L71-L86`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-archive/src/block_index.rs#L71-L86) (`FileRecord::add` min/max copy-paste typos at lines 75 and 82)
- [`neptune-core/src/application/rpc/server.rs#L2451-L2456`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/application/rpc/server.rs#L2451-L2456) (`get_aocl_leaf` checks `leaf_index > 0` instead of `leaf_index < aocl.num_leafs().await`)

## Root Cause & Invariant Violation

1. **Crash-recovery brick on new `blk{N}.dat` (`archival_state.rs:639-695`)**:
   `store_block` intentionally writes and flushes serialized block bytes into `blk{N}.dat` (`mmap.flush().unwrap()` at L692) *before* committing the `FileRecord` to `block_index_db`. If the process crashes or loses power in that window while creating the first block in a new `blk{N}.dat`, on restart `block_index_db.get(File(N))` returns `None`, while `blk{N}.dat` already has non-zero length on disk. Line 642 then permanently panics on every subsequent block write:
   ```rust
   assert!(
       block_file.metadata().await.unwrap().len().is_zero(),
       "If no file record exists, block file must be empty"
   );
   ```
   Additionally, lines 651–692 `.unwrap()` all filesystem/mmap operations (e.g., `ENOSPC`), crashing the node instead of propagating `Err(...)`.
2. **`FileRecord::add` min/max typos (`block_index.rs:75, 82`)**:
   - Line 75: `ret.min_block_height = std::cmp::min(self.max_block_height, block_header.height);` compares against `self.max_block_height` instead of `self.min_block_height`. Whenever blocks are added in ascending height order (`10 -> 20 -> 30`), `min_block_height` drifts upward to `20` (always lagging 1 block behind `max_block_height`).
   - Line 82: `ret.max_block_timestamp = std::cmp::max_by(ret.min_block_timestamp, block_header.timestamp, ...);` compares against `ret.min_block_timestamp` instead of `self.max_block_timestamp`. Whenever an out-of-order timestamp arrives (`1000 -> 2000 -> 1500`), `max_block_timestamp` drops backward from `2000` to `1500`.
3. **RPC `get_aocl_leaf` excludes leaf index `0` (`rpc/server.rs:2452`)**:
   Because AOCL leaf indices are 0-based (`0..aocl.num_leafs()`), checking `leaf_index > 0 && leaf_index < aocl.num_leafs().await` unconditionally returns `Ok(None)` for the genesis/first AOCL leaf (`leaf_index == 0`).

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) for the exact `FileRecord::add` and crash-recovery verification traces.

## Defensive Remediation

1. In `store_block`: when `file_record_value` is `None` and `block_file` has non-zero length (orphaned uncommitted tail from a prior crash), truncate the uncommitted file to `0` (or truncate back to `record.file_size` when `Some(record)` has trailing uncommitted bytes) and replace `.unwrap()` calls with `?`.
2. In `FileRecord::add`: fix line 75 to `std::cmp::min(self.min_block_height, block_header.height)` and line 82 to `std::cmp::max_by(self.max_block_timestamp, block_header.timestamp, ...)`.
3. In `rpc/server.rs:2452`: change `leaf_index > 0 && leaf_index < aocl.num_leafs().await` to `leaf_index < aocl.num_leafs().await`.

## Timeline

- **2026-12-22**: Identified, verified against commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`, and published as a constructive low-severity finding.
