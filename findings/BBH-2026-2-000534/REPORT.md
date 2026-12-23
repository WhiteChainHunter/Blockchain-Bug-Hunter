# [BBH-2026-2-000534] S2 Medium — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000534` |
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
| **Plaintext Commitment (`SHA-256`)** | `f65a5931c00940013414e735726bfe020443d83c2c16849a18120df1bfc23b72` |
| **Plaintext Size** | `1913` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000534",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1913,
  "plaintext_sha256": "f65a5931c00940013414e735726bfe020443d83c2c16849a18120df1bfc23b72",
  "salt_hex": "5caeb2eeb865f29deb5cd03a72ddb05f6bb441c7c62d180a565d223ce62c4b05",
  "nonce_hex": "5f9ddf6e35525bfce8b4971b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000534|2027-06-23T00:00:00Z|f65a5931c00940013414e735726bfe020443d83c2c16849a18120df1bfc23b72",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000534 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
