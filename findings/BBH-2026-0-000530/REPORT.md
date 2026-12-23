# [BBH-2026-0-000530] S0 Critical — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000530` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `18330ce30724a4d9ab552c167731421ba174c29ea30800f8a8df37ff8aa6429c` |
| **Plaintext Size** | `3563` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000530",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3563,
  "plaintext_sha256": "18330ce30724a4d9ab552c167731421ba174c29ea30800f8a8df37ff8aa6429c",
  "salt_hex": "2dcf2b1a1545887e9e901cb61a7ef68f2d506b666975b0830098a1c9ef982c90",
  "nonce_hex": "1ccb74ae357a7a869b673acf",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000530|2027-06-23T00:00:00Z|18330ce30724a4d9ab552c167731421ba174c29ea30800f8a8df37ff8aa6429c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000530 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
