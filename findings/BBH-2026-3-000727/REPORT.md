# [BBH-2026-3-000727] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000727` |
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
| **Plaintext Commitment (`SHA-256`)** | `b0c47c99db0030036a72f48290279f6f13425a3b069a79355e0e5d2e205d4d86` |
| **Plaintext Size** | `2070` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000727",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2070,
  "plaintext_sha256": "b0c47c99db0030036a72f48290279f6f13425a3b069a79355e0e5d2e205d4d86",
  "salt_hex": "657eaa9e74157af95bf8933b399e34cc4ccfe71ef9ed974286c9286cbdfdae20",
  "nonce_hex": "5b6a5b30ab8774e522ad635c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000727|2027-06-23T00:00:00Z|b0c47c99db0030036a72f48290279f6f13425a3b069a79355e0e5d2e205d4d86",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000727 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
