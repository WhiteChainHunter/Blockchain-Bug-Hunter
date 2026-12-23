# [BBH-2026-2-000513] S2 Medium — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000513` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `96a306e17f043532ec6da1edd6adbffefba717fd19f3ec8f2448363c6953b59e` |
| **Plaintext Size** | `1602` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000513",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1602,
  "plaintext_sha256": "96a306e17f043532ec6da1edd6adbffefba717fd19f3ec8f2448363c6953b59e",
  "salt_hex": "6491baf3d9d1222d0fe6ade816f3c7e9cf9199cd8d4c5473da5056ec6b653869",
  "nonce_hex": "db1b521098f2d3d4cf6b77f3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000513|2027-06-23T00:00:00Z|96a306e17f043532ec6da1edd6adbffefba717fd19f3ec8f2448363c6953b59e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000513 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
