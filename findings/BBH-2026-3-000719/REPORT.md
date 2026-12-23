# [BBH-2026-3-000719] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000719` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Quantova/Quantova-Chain](https://github.com/Quantova/Quantova-Chain) |
| **Pinned Commit** | `8e5c22896c90fe58e12c34c9a389a3402f2ef4a1` (`v0.18.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-qvhr-65c4-qgfc](https://github.com/Quantova/Quantova-Chain/security/advisories/GHSA-qvhr-65c4-qgfc)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTV-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ae435804974e7dad8932eedf8a3ade3ab84c03ac5acd0abdf1f2768b960b3eda` |
| **Plaintext Size** | `1812` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000719",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1812,
  "plaintext_sha256": "ae435804974e7dad8932eedf8a3ade3ab84c03ac5acd0abdf1f2768b960b3eda",
  "salt_hex": "d8d630608b391932697283d99c856f725433db7d923c2bf400e0c6c1c512382a",
  "nonce_hex": "dce3381781dc9b6c37271a29",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000719|2027-06-23T00:00:00Z|ae435804974e7dad8932eedf8a3ade3ab84c03ac5acd0abdf1f2768b960b3eda",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000719 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
