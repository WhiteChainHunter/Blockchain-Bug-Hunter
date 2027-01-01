# [BBH-2027-2-001186] S2 Medium — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001186` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `9476df900385a9c715b275a8fdee1525b6b26808491da3fa33f96f9d3e6995c9` |
| **Plaintext Size** | `2775` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001186",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2775,
  "plaintext_sha256": "9476df900385a9c715b275a8fdee1525b6b26808491da3fa33f96f9d3e6995c9",
  "salt_hex": "d70ae4345f3d8bbdf6460f1308e592a1d66c107d3e8c46100b44f8a3dadc4460",
  "nonce_hex": "cb1d7c607931157c7cf07f64",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001186|2027-01-08T00:00:00Z|9476df900385a9c715b275a8fdee1525b6b26808491da3fa33f96f9d3e6995c9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001186 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
