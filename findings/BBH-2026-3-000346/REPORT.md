# [BBH-2026-3-000346] ergo-wallet / avldb: Wallet keystore hardening & storage resource defects (cipherParams, FD/iterator leaks, 0644 permissions, key zeroing, addScan Short wrap, processSnapshot unlock)

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3033](https://github.com/ergoplatform/ergo/issues/3033). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000346` (Local Audit Ref: `ERGO-32`) |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L8, L10` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3033](https://github.com/ergoplatform/ergo/issues/3033)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `ergo-wallet/src/main/scala/org/ergoplatform/wallet/secrets/JsonSecretStorage.scala:43-49, 56-78, 98-115, 136`
  - `ergo-wallet/src/main/scala/org/ergoplatform/wallet/crypto/AES.scala:33, 54, 60-66`
  - `src/main/scala/org/ergoplatform/nodeView/wallet/persistence/WalletStorage.scala:148`
  - `avldb/src/main/scala/scorex/db/LDBVersionedStore.scala:426-441`, `avldb/src/main/scala/scorex/db/LDBKVStore.scala:106-119`
- **Root Cause**:
  1. `JsonSecretStorage.unlock` (line 70) passes current config `encryptionSettings` instead of `encryptedSecret.cipherParams`, breaking wallet unlock if PBKDF2 iteration count `c` is upgraded.
  2. `JsonSecretStorage.unlock` (line 57) never closes `Source.fromFile` (FD leak); `init` (lines 106–110) writes the keystore non-atomically with default umask (`0644`) instead of `0600` and without `try/finally`; `readFile` (line 136) calls `.toList` on nullable `dir.listFiles()`.
  3. Sensitive key material is not zeroed after use: decrypted `seed` in `unlock` (line 72), `seed` and derived `ExtendedSecretKey` in `checkSeed` (lines 45–47), `PBEKeySpec` password and derived AES key array in `AES.deriveEncryptionKeySpec` (lines 62–65), and `SecretString`s on `CheckSeed`/`InitWallet`/`RestoreWallet`. (`AES.encrypt` line 33 `splitAt(16)` also places the first 16 ciphertext bytes in `authTag` and leaves the GCM tag appended to `ciphertext`—round-trip compatible via `authTag ++ ciphertext`, but inconsistent with field names.)
  4. `WalletStorage.addScan` (line 148) wraps `(lastUsedScanId + 1).toShort` at `Short.MaxValue` into negative/reserved scan IDs.
  5. `LDBVersionedStore.processSnapshot` (lines 426–441) calls `lock.writeLock().unlock()` outside `finally` (deadlocking if `db.getSnapshot` throws, and throwing NPE in `finally` on `ro.snapshot().close()`); `LDBKVStore.lastKeyInRange` (line 109) never closes its LevelDB iterator.
- **Minimal Fix**: Use `encryptedSecret.cipherParams` in `unlock`; close `Source` and LevelDB iterator in `finally`; write keystore atomically via temp file with POSIX `0600` permissions; zero `seed`, `PBEKeySpec`, derived key bytes, and `SecretString`s in `finally`; guard `lastUsedScanId < Short.MaxValue`; move `writeLock.unlock()` and null-checked `snapshot.close()` into proper `try/finally` blocks in `LDBVersionedStore.processSnapshot`.
