# [BBH-2026-3-000029] `AbsoluteIndexSet::aocl_range()` unchecked `u128` overflow, history pagination overflow & unbounded RPC batch arrays

> **Defensive Security Notice**: This report is based solely on static source-code analysis and isolated offline Rust verification at pinned commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`. It contains no exploit scripts.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000029` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | L1, L5 |
| **Mainnet Reachable** | No *(RPC/local query hardening)* |
| **Disclosure Mode** | `public_issue` |
| **Status** | `verified` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Arithmetic Overflow / Silent Release Wraparound & RPC Parameter Bounds
- **Reachability & Trigger Threshold**: Calling `AbsoluteIndexSet::aocl_range()` on an unchecked deserialized `AbsoluteIndexSet` with `minimum` near `u128::MAX`, or calling JSON-RPC history/utxo-index queries with extreme pagination or unbounded arrays
- **Estimated Exposure**: Wrong AOCL range returned silently under `--release` (`overflow-checks = false`), debug-mode panic, and unbounded per-request index lookups
- **Recommended Remediation Phase**: `Next Release`

## Affected Code

- [`neptune-mutator-set/src/removal_record/absolute_index_set.rs#L187-L229`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-mutator-set/src/removal_record/absolute_index_set.rs#L187-L229) (`aocl_range()` unchecked `u128` addition at lines 193 and 210)
- [`neptune-core/src/application/json_rpc/server/service.rs#L1001-L1004`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/application/json_rpc/server/service.rs#L1001-L1004) (`let offset = (page * limit as u64) as usize;` unchecked multiplication)
- [`neptune-core/src/application/json_rpc/server/service.rs#L1534-L1636`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/application/json_rpc/server/service.rs#L1534-L1636) (`block_heights_by_flags_call`, `block_heights_by_addition_records_call`, `block_heights_by_absolute_index_sets_call`, `was_mined_call` accept unbounded input `Vec`s)

## Root Cause & Mathematical Proof

1. **`AbsoluteIndexSet::aocl_range()` unchecked `u128` additions (`absolute_index_set.rs:193, 210`)**:
   As noted in the struct comment at line 36 (*"A decoded value is unchecked"*), serde/bincode deserialization allows arbitrary `minimum: u128` and `distances: [u32; 45]`. Inside `aocl_range()`:
   - Line 193 computes `let max_bf_index = max_offset + self.minimum;` (unchecked `+`).
   - Line 210 computes `let max_active_window_end_on_insertion = (min_bf_index + (u128::from(WINDOW_SIZE)) + 1).next_multiple_of(u128::from(CHUNK_SIZE)) - u128::from(CHUNK_SIZE);` (unchecked `+`, `.next_multiple_of()`, and `-`).
   - When `minimum = u128::MAX - 5` and `max_offset = 10` (`< WINDOW_SIZE`), both additions overflow $2^{128}$: in debug builds this panics; in release builds (`overflow-checks = false`), both wrap around to small values, bypassing the `try_into::<u64>()` bound checks and returning `Ok((0, 7))` instead of `Err(MutatorSetError::AbsoluteIndexExceedsTheoreticalBound)`.
2. **History pagination overflow (`service.rs:1003`)**: `page * limit as u64` overflows `u64` when `page > u64::MAX / limit` (panicking in debug builds or wrapping to a small `offset` in release builds).
3. **Unbounded RPC batch arrays (`service.rs:1534-1636`)**: UTXO-index JSON-RPC endpoints collect arbitrarily large arrays of `announcement_flags`, `addition_records`, and `absolute_index_sets` into `HashSet`s and hold `self.state.lock_guard().await` for the entire LevelDB lookup batch.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) for offline Rust debug + release verification output confirming the `AbsoluteIndexSet::aocl_range()` panic in debug mode and silent wraparound in release mode.

## Defensive Remediation

1. Replace all arithmetic in `AbsoluteIndexSet::aocl_range()` with `checked_add`, `checked_next_multiple_of`, and `checked_sub`, returning `Err(MutatorSetError::AbsoluteIndexExceedsTheoreticalBound)` on any overflow.
2. Use `page.checked_mul(limit as u64)` (or `saturating_mul`) in `service.rs:1003`.
3. Enforce explicit maximum batch sizes (e.g., `MAX_BATCH_QUERY_LEN = 1_000`) on UTXO-index JSON-RPC endpoints before acquiring `GlobalStateLock`.

## Timeline

- **2026-12-22**: Identified, verified offline against commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`, and published as a constructive low-severity finding.
