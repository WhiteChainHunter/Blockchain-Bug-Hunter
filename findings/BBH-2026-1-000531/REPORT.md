# [BBH-2026-1-000531] S1 High — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000531` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `3d257985ce1ce9582456bc6cd713197fb86a67cd246c47f58b06cf950ca460c4` |
| **Plaintext Size** | `2779` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000531",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2779,
  "plaintext_sha256": "3d257985ce1ce9582456bc6cd713197fb86a67cd246c47f58b06cf950ca460c4",
  "salt_hex": "5da21e7d623bc6a07257dd937d33316db843dae3d6052ffaa02bb1b7e996b9b2",
  "nonce_hex": "2bd73939a3542eaeca6b66d6",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000531|2027-06-23T00:00:00Z|3d257985ce1ce9582456bc6cd713197fb86a67cd246c47f58b06cf950ca460c4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000531 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
