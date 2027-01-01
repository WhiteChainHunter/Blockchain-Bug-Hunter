# [BBH-2027-0-001172] S0 Critical — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-0-001172` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `288e11dfdca6bbfed174c920d99c081748b4f9f71087a59e9d4bbcfaa5819ffd` |
| **Plaintext Size** | `4486` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-0-001172",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 4486,
  "plaintext_sha256": "288e11dfdca6bbfed174c920d99c081748b4f9f71087a59e9d4bbcfaa5819ffd",
  "salt_hex": "41a235fc608ca38a44dde3ad93f2f15b112e2ad2a1bd35ad31de337a7583b421",
  "nonce_hex": "849373b7ed3074e826cec37f",
  "aad": "BBH-SEAL-v1|BBH-2027-0-001172|2027-01-08T00:00:00Z|288e11dfdca6bbfed174c920d99c081748b4f9f71087a59e9d4bbcfaa5819ffd",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-0-001172 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
