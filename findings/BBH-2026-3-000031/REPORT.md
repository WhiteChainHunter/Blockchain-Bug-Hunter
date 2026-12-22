# [BBH-2026-3-000031] `neptune-cli` off-chain filename collision, concurrent `personal_send` race, `consolidate()` panic, `PrimitiveWitness::validate` gaps & `Coin::fmt` panic

> **Defensive Security Notice**: This report is based solely on static source-code analysis and isolated offline verification at pinned commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`. It contains no exploit scripts.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000031` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | L1, L4 |
| **Mainnet Reachable** | No *(local wallet / CLI / library API)* |
| **Disclosure Mode** | `public_issue` |
| **Status** | `verified` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Local Wallet / CLI Operational Safety & Input Hygiene
- **Reachability & Trigger Threshold**: Local user/wallet operator actions (multi-output CLI transfer, concurrent RPC sends, or calling `Display` on untrusted `Coin`)
- **Estimated Exposure**: Aborted off-chain notification file generation after tx broadcast, local wallet send race, or local panic
- **Recommended Remediation Phase**: `Next Release`

## Affected Code

- [`neptune-core-cli/src/main.rs#L1437-L1475`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core-cli/src/main.rs#L1437-L1475) (single `timestamp` computed outside `for entry in private_notifications`, followed by `File::create_new(&file_path)?`)
- [`neptune-core/src/application/json_rpc/server/service.rs#L1349-L1368`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/application/json_rpc/server/service.rs#L1349-L1368) (`future_change_key()` sampled under temporary lock before releasing lock for async proving)
- [`neptune-core/src/api/tx_initiation/consolidate.rs#L167-L169`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/api/tx_initiation/consolidate.rs#L167-L169) (`SendError::RecordTransaction` unconditionally calls `panic!`)
- [`neptune-consensus/src/transaction/primitive_witness.rs#L258-L325`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-consensus/src/transaction/primitive_witness.rs#L258-L325) (`PrimitiveWitness::validate` omits full lock-script execution & output commitment binding relative to STARK prover)
- [`neptune-consensus/src/transaction/utxo.rs#L43-L45`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-consensus/src/transaction/utxo.rs#L43-L45) (`Coin::fmt` calls `self.release_date().unwrap()` on malformed `TimeLock` coin states)

## Root Cause & Invariant Violation

1. **`neptune-cli` off-chain notification filename collision (`neptune-core-cli/src/main.rs:1437-1470`)**:
   `timestamp` is captured **once** before iterating over `private_notifications`, and each file is created with `File::create_new(format!("{}-{}.json", entry.recipient_abbrev, timestamp))?`. When a transaction contains two off-chain outputs to the same recipient (or two recipients sharing the same abbreviated bech32m prefix), the second iteration fails with `ErrorKind::AlreadyExists` and aborts the loop via `?` — skipping all remaining recipients' transfer files *after* the transaction has already been broadcast on-chain.
2. **Concurrent `personal_send` change-key / UTXO selection race (`service.rs:1349-1368`)**:
   `personal_send` reads `wallet_state.future_change_key()` under a short read lock, drops the lock while generating proofs, and relies on `MainLoopHandler` later incrementing the derivation counter. Two concurrent `personal_send` requests receive the exact same `change_key` and can select overlapping unspent UTXOs, causing one transaction to fail or reuse the same change address.
3. **`consolidate()` panics on stale state (`consolidate.rs:167-169`)**:
   If a concurrent block arrival or user send invalidates an input selected for consolidation before `record_own_transaction`, `SendError::RecordTransaction` hits `panic!("We just made an invalid transaction: ...")` instead of returning `Err(ConsolidationError::...)`.
4. **`Coin::fmt` unconditional `.unwrap()` (`utxo.rs:44`)**:
   While `NativeCurrency` decoding errors are handled gracefully at lines 38–41, a `Coin` with `type_script_hash == TimeLock.hash()` and malformed `state` (e.g., `vec![]`) causes `self.release_date()` to return `None`, panicking `Display::fmt`.
5. **`PrimitiveWitness::validate` partial checks (`primitive_witness.rs:258-325`)**:
   The local helper `PrimitiveWitness::validate` checks membership proofs and type scripts but does not mirror every lock-script and output commitment invariant verified by `SingleProof`, which can surprise library callers relying on `validate()` prior to proving.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) for offline verification details confirming `Coin::fmt` panic on malformed `TimeLock` state and the CLI loop filename collision.

## Defensive Remediation

1. Include the 0-based notification index (`format!("{}-{}-{}.json", entry.recipient_abbrev, timestamp, idx)`) in `neptune-core-cli/src/main.rs:1466` and continue writing remaining files on per-file I/O error while collecting errors.
2. Serialize wallet transaction-initiation calls (or reserve UTXOs and bump/allocate change keys atomically under a wallet send mutex) in `service.rs`.
3. Return `Err(ConsolidationError::...)` instead of `panic!` in `consolidate.rs:168`.
4. In `utxo.rs:44`, handle `None` gracefully (`match self.release_date() { Some(ts) => format!("Timelock until: {ts}"), None => "Timelock (invalid state)".to_owned() }`).
5. Document or expand `PrimitiveWitness::validate` to validate lock scripts and kernel output commitments consistently.

## Timeline

- **2026-12-22**: Identified, verified against commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`, and published as a constructive low-severity finding.
