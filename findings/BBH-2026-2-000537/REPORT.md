# [BBH-2026-2-000537] S2 Medium — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000537` |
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
| **Plaintext Commitment (`SHA-256`)** | `10509d9b734598f6aa8a76b6f17b151ef3770733548a9803054c178c4803f54a` |
| **Plaintext Size** | `1683` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000537",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1683,
  "plaintext_sha256": "10509d9b734598f6aa8a76b6f17b151ef3770733548a9803054c178c4803f54a",
  "salt_hex": "aa6726e0feb3bf43f3c4dc8f4deaf3f9e6538fb6791f5d5266d66dff73b49593",
  "nonce_hex": "4c48fac54e01bc22a053d4b1",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000537|2027-06-23T00:00:00Z|10509d9b734598f6aa8a76b6f17b151ef3770733548a9803054c178c4803f54a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000537 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
