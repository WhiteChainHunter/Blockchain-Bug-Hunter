# Offline Verification — BBH-2026-3-000031

- **Target**: `Neptune-Crypto/neptune-core @ ebfeacf388ebaae1b48bf5e71dc26595e70de749`
- **Environment**: Isolated local verification (no mainnet interaction)

## Verification Summary

1. **`Coin::fmt` panic (`neptune-consensus/src/transaction/utxo.rs:44`)**:
   - Constructing `Coin { type_script_hash: TimeLock.hash(), state: vec![] }` causes `self.release_date()` to return `None` (`Timestamp::decode(&[])` returns `Err`), triggering `Option::unwrap()` panic inside `Display::fmt`.
2. **`neptune-core-cli/src/main.rs:1437-1470`**:
   - Confirmed `timestamp` is sampled once at L1437 before `for entry in private_notifications` at L1444, and `File::create_new(&file_path)?` at L1469 fails immediately with `EEXIST` on a second entry with the same `recipient_abbrev`.
3. **`consolidate.rs:167-169` & `service.rs:1349-1368`**:
   - Confirmed unconditional `panic!` on `SendError::RecordTransaction` and unlocked gap between `future_change_key()` and `MainLoopHandler` counter increment.
