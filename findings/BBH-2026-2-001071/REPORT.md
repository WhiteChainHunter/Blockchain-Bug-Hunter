# [BBH-2026-2-001071] S2 Medium — Sealed (`DASH-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `dashpay/dash` (`v23.x`, commit `042fd8e5b3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001071` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [dashpay/dash](https://github.com/dashpay/dash) |
| **Pinned Commit** | `042fd8e5b31847ba850fb12407f8db4a170514c8` (`v23.x`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:17:57Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `DASH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8b35ab3dd836f3bdd86d33d2c965d9f3db8abcafc03daa4399ab986524d10f91` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e4ad72313d199ff706b6deb05f7a9643d515892455e0166706e8d32903a1d522` |
| **Plaintext Size** | `2710` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001071",
  "key_id": "DASH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8b35ab3dd836f3bdd86d33d2c965d9f3db8abcafc03daa4399ab986524d10f91",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:57Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2710,
  "plaintext_sha256": "e4ad72313d199ff706b6deb05f7a9643d515892455e0166706e8d32903a1d522",
  "salt_hex": "cb9ec6373f2e463f6f40f60811d9897a6db9c9dfbbddf16677c401e531bababc",
  "nonce_hex": "c3055ce72ef375a8a04e7b64",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001071|2027-01-25T00:00:00Z|e4ad72313d199ff706b6deb05f7a9643d515892455e0166706e8d32903a1d522",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001071 --key-hex <256-hex-char-DASH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DASH-2026 --key-hex <256-hex-char-DASH-2026-key> --write
```
