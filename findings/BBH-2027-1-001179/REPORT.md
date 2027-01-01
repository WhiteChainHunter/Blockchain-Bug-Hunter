# [BBH-2027-1-001179] S1 High — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001179` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `712b9f8c64b6db36321186e990298ce5757a76e6e70de81b9ac528b3c5e8e663` |
| **Plaintext Size** | `4458` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001179",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 4458,
  "plaintext_sha256": "712b9f8c64b6db36321186e990298ce5757a76e6e70de81b9ac528b3c5e8e663",
  "salt_hex": "23328ff89208200b3a44feb205924c116a4be4eccf47c3af44a5cc07dedc5d61",
  "nonce_hex": "12565c3424ebd169f1bbcbe3",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001179|2027-01-08T00:00:00Z|712b9f8c64b6db36321186e990298ce5757a76e6e70de81b9ac528b3c5e8e663",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001179 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
