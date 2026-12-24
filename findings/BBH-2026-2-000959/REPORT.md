# [BBH-2026-2-000959] S2 Medium — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000959` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [tensorcash/bcore](https://git.tensorcash.org/tensorcash/bcore) |
| **Pinned Commit** | `089f4030e11bc1b44fa3f09066f49ced2d7828df` (`public/v1.2.7rc1`) |
| **Embargo Window** | 15 days (Sealed `2026-12-24T03:39:51Z` -> Scheduled Unlock `2027-01-08`) |
| **Disclosure Channel** | Coordinated private disclosure (channel request pending) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `43a69f06042abb88d9821455deb6543d16cabc2cfa01df69ee52e3fc36546c88` |
| **Plaintext Size** | `2110` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000959",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2110,
  "plaintext_sha256": "43a69f06042abb88d9821455deb6543d16cabc2cfa01df69ee52e3fc36546c88",
  "salt_hex": "bd8b62031d2c65541524125bce7f0c769bb984db2a5856fc447549dc8df5cd72",
  "nonce_hex": "8cc9b8350975d53466c8f643",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000959|2027-01-08T00:00:00Z|43a69f06042abb88d9821455deb6543d16cabc2cfa01df69ee52e3fc36546c88",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000959 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
