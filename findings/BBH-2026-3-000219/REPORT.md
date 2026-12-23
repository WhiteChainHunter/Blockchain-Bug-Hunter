# [BBH-2026-3-000219] wallet: public library API verify_der_signature double-hashes 32-byte digest and omits low-S enforcement

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000219` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L2, L10` |
| **Mainnet Reachable** | No (non-default / local / dormant) |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/wallet.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/wallet.rs#L7-L32) — `verify_der_signature` calling `verifying_key.verify(digest, &sig)` instead of `verify_prehash` and omitting `normalize_s()` check

## Root Cause & Invariant Violation

`wallet::verify_der_signature` (`src/wallet.rs:7-32`) accepts a caller-precomputed `digest: &[u8; 32]` and passes it to `k256::ecdsa::VerifyingKey::verify(digest, &sig)`, which hashes the slice with SHA-256 a second time (diverging from `src/chain.rs` and `src/settlement.rs`, which use `verify_prehash`). It also does not reject non-canonical high-S signatures (`sig.normalize_s().is_some()`).

## Impact

Currently unused by internal callers in `src/`, but exported as a public library API (`irium_node_rs::wallet::verify_der_signature`); any downstream caller or SDK using it fails to verify standard prehashed signatures and accepts high-S malleable ECDSA signatures.

## Offline Verification

Verified directly in `src/wallet.rs:7-32`.

## Defensive Remediation

Replace `verifying_key.verify(digest, &sig)` with `verifying_key.verify_prehash(digest, &sig)` and reject signatures where `sig.normalize_s().is_some()`.
