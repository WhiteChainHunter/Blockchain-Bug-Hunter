# [BBH-2026-1-000506] S1 High — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000506` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `3c4d2e78b673ee4191e8b25276a6da85a5643cba2a17aef34919bbb6685cf674` |
| **Plaintext Size** | `2483` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000506",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2483,
  "plaintext_sha256": "3c4d2e78b673ee4191e8b25276a6da85a5643cba2a17aef34919bbb6685cf674",
  "salt_hex": "2ee56199acec7470f6978ad907eac45b4ecd2dbaa4506ae5307083df6434615e",
  "nonce_hex": "8e0fb1ff9d54a85a1e261b7e",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000506|2027-06-23T00:00:00Z|3c4d2e78b673ee4191e8b25276a6da85a5643cba2a17aef34919bbb6685cf674",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000506 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
