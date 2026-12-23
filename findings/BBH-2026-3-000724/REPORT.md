# [BBH-2026-3-000724] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000724` |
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
| **Plaintext Commitment (`SHA-256`)** | `6c1b4f3bc214aff099c63de40eb59477d4bcaf7ea5e8e2bafdf26d3c25217438` |
| **Plaintext Size** | `1661` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000724",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1661,
  "plaintext_sha256": "6c1b4f3bc214aff099c63de40eb59477d4bcaf7ea5e8e2bafdf26d3c25217438",
  "salt_hex": "2ca668ad4a1839c60b4fd988d8e9cae607fe55e6fa878a39a8a7a78e05b662c1",
  "nonce_hex": "5fb7f3a99e383a54192a61b5",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000724|2027-06-23T00:00:00Z|6c1b4f3bc214aff099c63de40eb59477d4bcaf7ea5e8e2bafdf26d3c25217438",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000724 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
