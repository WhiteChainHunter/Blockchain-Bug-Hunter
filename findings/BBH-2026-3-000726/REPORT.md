# [BBH-2026-3-000726] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000726` |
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
| **Plaintext Commitment (`SHA-256`)** | `afbff3c01b498a1d27b236594dd1f646bb3e68199fd968a37cd0add2f179599c` |
| **Plaintext Size** | `1757` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000726",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1757,
  "plaintext_sha256": "afbff3c01b498a1d27b236594dd1f646bb3e68199fd968a37cd0add2f179599c",
  "salt_hex": "7838515c9e705faac03fef8c92492cc170e3d03491530de9e3e62d4b7f57a9de",
  "nonce_hex": "a6bfc82b36a91d3af6c8cb0c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000726|2027-06-23T00:00:00Z|afbff3c01b498a1d27b236594dd1f646bb3e68199fd968a37cd0add2f179599c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000726 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
