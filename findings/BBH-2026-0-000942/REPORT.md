# [BBH-2026-0-000942] S0 Critical — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000942` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `f1637fc0dc4be24ebd7a6208218efc2efdf513d0175b6f05506b45db763859d3` |
| **Plaintext Size** | `2638` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000942",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2638,
  "plaintext_sha256": "f1637fc0dc4be24ebd7a6208218efc2efdf513d0175b6f05506b45db763859d3",
  "salt_hex": "3cc9cb96109478f05f94076e4d4311970a771d4c14beea394d16c63212515d8a",
  "nonce_hex": "4fc737e6928548b198109eaf",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000942|2027-01-08T00:00:00Z|f1637fc0dc4be24ebd7a6208218efc2efdf513d0175b6f05506b45db763859d3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000942 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
