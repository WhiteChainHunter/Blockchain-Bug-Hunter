# [BBH-2026-3-000542] S3 Low — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000542` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `AVL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `684c4a5759bb06633d5d4604365d820df1384a5daafa3abe5bcc462fbc47668f` |
| **Plaintext Size** | `1596` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000542",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1596,
  "plaintext_sha256": "684c4a5759bb06633d5d4604365d820df1384a5daafa3abe5bcc462fbc47668f",
  "salt_hex": "e0c30bfdbbac5ee76038a6cce4907617436b370990f5ffd064ede15cc5ecc789",
  "nonce_hex": "5a57fb28cc5394d9f3a468b2",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000542|2027-06-23T00:00:00Z|684c4a5759bb06633d5d4604365d820df1384a5daafa3abe5bcc462fbc47668f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000542 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
