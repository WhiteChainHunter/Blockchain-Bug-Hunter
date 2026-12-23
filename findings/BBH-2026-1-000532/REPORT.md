# [BBH-2026-1-000532] S1 High — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000532` |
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
| **Plaintext Commitment (`SHA-256`)** | `0cf92bcec3c910b0c5cc8fdc395aea10cfaf8634ec46d000c63889453098dbed` |
| **Plaintext Size** | `3210` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000532",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3210,
  "plaintext_sha256": "0cf92bcec3c910b0c5cc8fdc395aea10cfaf8634ec46d000c63889453098dbed",
  "salt_hex": "2546c16942625c6db7764486b108e5f7490e644ff0e4ff2ed635f87da2801ed9",
  "nonce_hex": "f1ebfa2251a38c836f3ba69d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000532|2027-06-23T00:00:00Z|0cf92bcec3c910b0c5cc8fdc395aea10cfaf8634ec46d000c63889453098dbed",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000532 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
