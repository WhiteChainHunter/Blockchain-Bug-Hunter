# [BBH-2027-3-001188] S3 Low — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-3-001188` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [btxchain/btx](https://github.com/btxchain/btx) |
| **Pinned Commit** | `e03d47993a3b3e38a37db5a40d70c6adff0cb41a` (`v0.34.20`) |
| **Embargo Window** | 7 days (Sealed `2027-01-01T14:55:43Z` -> Scheduled Unlock `2027-01-08`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (delivered `2027-01-01`; Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BTX-2027` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2cc3b8b197d72e2aa1489ff4abec903bfa01d02b215002895d14188bcd2d674e` |
| **Plaintext Size** | `4027` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-3-001188",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 4027,
  "plaintext_sha256": "2cc3b8b197d72e2aa1489ff4abec903bfa01d02b215002895d14188bcd2d674e",
  "salt_hex": "9cc51377fb93440da15cf58de9e55275fbb18c5ff9e648f1eb707f810fd63b14",
  "nonce_hex": "7d6100c4e4e3a01ddbf9ab6a",
  "aad": "BBH-SEAL-v1|BBH-2027-3-001188|2027-01-08T00:00:00Z|2cc3b8b197d72e2aa1489ff4abec903bfa01d02b215002895d14188bcd2d674e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-3-001188 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
