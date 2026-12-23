# [BBH-2026-2-000540] S2 Medium — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000540` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `49e9f96a871e6cb2d1ce3b315a4231887378e59f63d15e600e03c42a1461043b` |
| **Plaintext Size** | `1532` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000540",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1532,
  "plaintext_sha256": "49e9f96a871e6cb2d1ce3b315a4231887378e59f63d15e600e03c42a1461043b",
  "salt_hex": "44661ff1cddf5f9bdebb3e77b9f7acb33c0c37b86a30afb724eaf25dfa76bfc6",
  "nonce_hex": "0cdbff3ddc9747c843fa74bc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000540|2027-06-23T00:00:00Z|49e9f96a871e6cb2d1ce3b315a4231887378e59f63d15e600e03c42a1461043b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000540 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
