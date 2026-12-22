# Offline Verification — BBH-2026-3-000030

- **Target**: `Neptune-Crypto/neptune-core @ ebfeacf388ebaae1b48bf5e71dc26595e70de749`
- **Environment**: Isolated local unit-test & source verification (no mainnet interaction)

## Verification Summary

1. **`FileRecord::add` (`neptune-archive/src/block_index.rs:75, 82`)**:
   - Input sequence:
     - Block 1: `height = 10`, `timestamp = 1000` -> `FileRecord::new`: `min_height = 10, max_height = 10, min_ts = 1000, max_ts = 1000`.
     - Block 2: `height = 20`, `timestamp = 2000` -> `r1.add`: `min_height = min(10, 20) = 10, max_height = 20, min_ts = 1000, max_ts = max(1000, 2000) = 2000`.
     - Block 3: `height = 30`, `timestamp = 1500` -> `r2.add`:
       - `min_block_height = min(self.max_block_height=20, 30) = 20` (**corrupted**, expected `10`).
       - `max_block_timestamp = max(ret.min_block_timestamp=1000, 1500) = 1500` (**corrupted**, expected `2000`).
2. **`archival_state.rs:642-694`**:
   - Confirmed `mmap.flush().unwrap()` executes at line 692 strictly before `block_index_db` batch commit, and line 642 asserts `block_file.metadata().await.unwrap().len().is_zero()` whenever `FileRecord` is absent.
3. **`rpc/server.rs:2452`**:
   - Confirmed `match leaf_index > 0 && leaf_index < aocl.num_leafs().await` evaluates `false` for `leaf_index == 0`, returning `Ok(None)`.
