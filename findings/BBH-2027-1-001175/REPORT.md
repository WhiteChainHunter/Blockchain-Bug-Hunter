# [BBH-2027-1-001175] S1 High — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001175` |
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
| **Plaintext Commitment (`SHA-256`)** | `e7acb63a33856546f09b986afc9cb9fb1fc393c279212e19a71f63accafe7452` |
| **Plaintext Size** | `5078` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001175",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 5078,
  "plaintext_sha256": "e7acb63a33856546f09b986afc9cb9fb1fc393c279212e19a71f63accafe7452",
  "salt_hex": "d70c8fac742391d5a3e69120ca1a30b271289f592a92cc224376ecb783cf3b6b",
  "nonce_hex": "794abe6a281d05019811da8c",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001175|2027-01-08T00:00:00Z|e7acb63a33856546f09b986afc9cb9fb1fc393c279212e19a71f63accafe7452",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001175 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
