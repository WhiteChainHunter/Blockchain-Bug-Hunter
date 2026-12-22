# [BBH-2026-3-000028] `DbtMap::clear()` unconditionally panics on persisted non-empty maps after reopen

> **Defensive Security Notice**: This report is based solely on static source-code analysis and isolated offline code inspection at pinned commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`. It contains no exploit scripts or network payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000028` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | L4 |
| **Mainnet Reachable** | No |
| **Disclosure Mode** | `public_issue` |
| **Status** | `verified` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Local Database Persistence Crash / Operational Reliability
- **Reachability & Trigger Threshold**: Reopening any persisted non-empty `DbtMap` across restart and invoking `clear()`
- **Estimated Exposure**: Unhandled panic in local storage layer (`DbtVecPrivate::pop`)
- **Recommended Remediation Phase**: `Next Release`

## Affected Code

- [`neptune-database/src/storage/storage_schema/dbtmap.rs#L83-L98`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-database/src/storage/storage_schema/dbtmap.rs#L83-L98)
- [`neptune-database/src/storage/storage_schema/dbtmap_private.rs#L39`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-database/src/storage/storage_schema/dbtmap_private.rs#L39) & [`#L196-L202`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-database/src/storage/storage_schema/dbtmap_private.rs#L196-L202)
- [`neptune-database/src/storage/storage_schema/dbtvec_private.rs#L325-L337`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-database/src/storage/storage_schema/dbtvec_private.rs#L325-L337)

## Root Cause & Invariant Violation

`DbtMap<K, V>` wraps `DbtMapPrivate<K, V>`, which maintains an internal `keys_by_index: AtomicRw<DbtVec<K>>` table tracking all inserted keys in insertion order.

1. Unlike `DbtVec::restore_or_new` (which initializes `current_length` from persisted storage), `DbtMap::restore_or_new` is implemented as an empty no-op:
   ```rust
   #[async_trait::async_trait]
   impl<K, V> DbTable for DbtMap<K, V> {
       #[inline]
       // No preprocessing needed for this table type
       async fn restore_or_new(&mut self) {}
   }
   ```
2. Consequently, when a persisted non-empty `DbtMap` is reopened from LevelDB, its inner `keys_by_index` vector retains `current_length == None` even though `persisted_length() > 0`.
3. Calling `DbtMap::clear()` delegates to `keys_by_index.clear().await`, which loops calling `DbtVecPrivate::pop()`:
   - `self.is_empty().await` reads `persisted_length() > 0` and returns `false`.
   - Line 332 immediately executes `self.current_length.as_mut().expect("there should be some value")`, unconditionally panicking on the first element.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) for the isolated regression test scenario reproducing the reopen-then-clear panic.

## Defensive Remediation

1. Forward `restore_or_new` in `DbtMap` to its inner key vector:
   ```rust
   async fn restore_or_new(&mut self) {
       self.inner.restore_or_new().await;
   }
   ```
   where `DbtMapPrivate::restore_or_new` invokes `self.keys_by_index.lock_guard_mut().await.restore_or_new().await`.
2. Add a unit test in `neptune-database/src/storage/storage_schema/mod.rs` that inserts into a `DbtMap`, persists, closes and reopens the LevelDB handle, calls `restore_or_new()`, and verifies `clear()` succeeds cleanly.

## Timeline

- **2026-12-22**: Identified, verified against commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`, and published as a constructive low-severity finding.
