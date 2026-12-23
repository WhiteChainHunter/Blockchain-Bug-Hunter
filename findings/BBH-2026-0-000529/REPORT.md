# [BBH-2026-0-000529] S0 Critical — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000529` |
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
| **Plaintext Commitment (`SHA-256`)** | `6df8753842327545aa9ec8340c94d79a408aa1a76307dc31165d93054e369fea` |
| **Plaintext Size** | `4298` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000529",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4298,
  "plaintext_sha256": "6df8753842327545aa9ec8340c94d79a408aa1a76307dc31165d93054e369fea",
  "salt_hex": "edb995764737ef3e37b48fdb4048873447d642e349c9b106da6aba79b4b76f85",
  "nonce_hex": "82b57f98f6c8c122527c12d1",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000529|2027-06-23T00:00:00Z|6df8753842327545aa9ec8340c94d79a408aa1a76307dc31165d93054e369fea",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000529 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
