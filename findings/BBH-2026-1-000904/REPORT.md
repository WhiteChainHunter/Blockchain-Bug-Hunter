# [BBH-2026-1-000904] S1 High — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000904` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 35 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-01-31`) |
| **Disclosure Channel** | Resolved upstream in [armaxcoincore/armax-coin#92](https://github.com/armaxcoincore/armax-coin/pull/92) |
| **Current Status** | `fixed` ([PR #92](https://github.com/armaxcoincore/armax-coin/pull/92)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e687988db325fff2794e892cebb6fad370e26a3a4074ff2a80fe7305490d6fd9` |
| **Plaintext Size** | `3551` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000904",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 3551,
  "plaintext_sha256": "e687988db325fff2794e892cebb6fad370e26a3a4074ff2a80fe7305490d6fd9",
  "salt_hex": "f64111d4219818b5223f4f8b8fd9d7a4ad795db05b4417f356444cec6feaa41d",
  "nonce_hex": "14f694856ddd314498635912",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000904|2027-01-31T00:00:00Z|e687988db325fff2794e892cebb6fad370e26a3a4074ff2a80fe7305490d6fd9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000904 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
