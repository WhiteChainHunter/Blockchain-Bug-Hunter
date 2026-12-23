# [BBH-2026-2-000217] wallet_store / irium-wallet: non-atomic wallet key writes, post-write 0600 permission race, plaintext backup permissions, nonce-length panic, and missing secret zeroization

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000217` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L8, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/wallet_store.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/wallet_store.rs#L329-L338, L664-L727) — `decrypt_wallet` unchecked `Nonce::from_slice(&nonce)`, non-atomic `save_encrypted_wallet` with post-write `0o600`, and world-readable `.plaintext.bak.<ts>` backup
- [`src/bin/irium-wallet.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/irium-wallet.rs#L2042-L2056) — `save_wallet` truncating key file via `fs::write` before `set_permissions(0o600)`

## Root Cause & Invariant Violation

(1) `save_wallet` and `save_encrypted_wallet` truncate and write key files directly via `fs::write` before calling `set_permissions(0o600)`, leaving both a crash-corruption window and a creation umask race. (2) `migrate_to_encrypted` creates `.plaintext.bak.<ts>` without setting `0o600`. (3) `decrypt_wallet` (`wallet_store.rs:334`) passes `nonce` directly to `Nonce::from_slice(&nonce)` without checking `nonce.len() == 12`, panicking on bad files. (4) Plaintext JSON key payloads and derived AES keys are not zeroized on drop.

## Impact

Local multi-user key disclosure during creation/migration, permanent wallet loss on crash mid-write, and panic on corrupted wallet files.

## Offline Verification

Verified directly in `src/wallet_store.rs:329-338, 664-727` and `src/bin/irium-wallet.rs:2042-2056`.

## Defensive Remediation

Write to a same-directory temp file created with `OpenOptions::mode(0o600)` (`create_new`), `write_all` + `sync_all`, and atomically `fs::rename`; apply `0o600` to backups; validate `nonce.len() == 12` returning `Err`; wrap keys and plaintext buffers in `Zeroizing`.
