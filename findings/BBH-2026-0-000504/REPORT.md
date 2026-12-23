# [BBH-2026-0-000504] S0 Critical — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000504` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `57e5686e43671957f4538a3caedca2464c79ad4dfde397e655117f9ec1a8236e` |
| **Plaintext Size** | `3866` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000504",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3866,
  "plaintext_sha256": "57e5686e43671957f4538a3caedca2464c79ad4dfde397e655117f9ec1a8236e",
  "salt_hex": "6577596e8bbb2d0e82a1b90f66ce1367162ab9d4bdaf3858fbe1daa280a53482",
  "nonce_hex": "8cd4f629bbc98562d16a2be5",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000504|2027-06-23T00:00:00Z|57e5686e43671957f4538a3caedca2464c79ad4dfde397e655117f9ec1a8236e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000504 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
