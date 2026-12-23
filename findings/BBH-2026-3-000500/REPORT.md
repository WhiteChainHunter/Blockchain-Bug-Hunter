# [BBH-2026-3-000500] S3 Low — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000500` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [kaspanet/rusty-kaspa](https://github.com/kaspanet/rusty-kaspa) |
| **Pinned Commit** | `2607c4629fe3eddad4e957247c6955358fc96e04` (`v2.3.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-v596-xhgr-7pg9](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `KASPA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e9fa459c4bc1d16713a6b53e04302c2ec44b0eda246f9fd9e52190c78bf96250` |
| **Plaintext Size** | `2412` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000500",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2412,
  "plaintext_sha256": "e9fa459c4bc1d16713a6b53e04302c2ec44b0eda246f9fd9e52190c78bf96250",
  "salt_hex": "a55bfc382a7bbf7aec80a2c03af55a9a7792ebe4363624b0f192e4cfd7e43b08",
  "nonce_hex": "bc925a7271a4f5a8cb300b15",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000500|2027-06-23T00:00:00Z|e9fa459c4bc1d16713a6b53e04302c2ec44b0eda246f9fd9e52190c78bf96250",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000500 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
