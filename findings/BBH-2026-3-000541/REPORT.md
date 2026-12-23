# [BBH-2026-3-000541] S3 Low — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000541` |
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
| **Plaintext Commitment (`SHA-256`)** | `d837f1ebea149761a32480699e584ab77baf190cb84a9e61790a0184ff432b97` |
| **Plaintext Size** | `1493` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000541",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1493,
  "plaintext_sha256": "d837f1ebea149761a32480699e584ab77baf190cb84a9e61790a0184ff432b97",
  "salt_hex": "dd6f22244e52aea4f64a1c1af5cea9a5c0b06c2902f21b1f718fd6381e0e8cec",
  "nonce_hex": "682214bb776fdbe6a96b1bef",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000541|2027-06-23T00:00:00Z|d837f1ebea149761a32480699e584ab77baf190cb84a9e61790a0184ff432b97",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000541 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
