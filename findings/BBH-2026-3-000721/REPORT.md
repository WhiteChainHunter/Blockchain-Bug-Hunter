# [BBH-2026-3-000721] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000721` |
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
| **Plaintext Commitment (`SHA-256`)** | `71b327d6e313b00ab43e9565cf9c72def525d085c3d693c8de89252dd2dd3ceb` |
| **Plaintext Size** | `1671` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000721",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1671,
  "plaintext_sha256": "71b327d6e313b00ab43e9565cf9c72def525d085c3d693c8de89252dd2dd3ceb",
  "salt_hex": "48a4818ca9caf9ac09e925ce69d0f7642e48532b47c80db8dd45eda7ca523055",
  "nonce_hex": "a3654c8962f710a6693d5347",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000721|2027-06-23T00:00:00Z|71b327d6e313b00ab43e9565cf9c72def525d085c3d693c8de89252dd2dd3ceb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000721 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
