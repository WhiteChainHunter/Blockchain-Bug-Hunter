# [BBH-2027-1-001176] S1 High — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001176` |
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
| **Plaintext Commitment (`SHA-256`)** | `8b96bbf4a018322d3a134bb7b7136f8dbd2e6d7c7bdee9fc3980f68cbce93473` |
| **Plaintext Size** | `3490` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001176",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3490,
  "plaintext_sha256": "8b96bbf4a018322d3a134bb7b7136f8dbd2e6d7c7bdee9fc3980f68cbce93473",
  "salt_hex": "d00e5d8bbee5a69c119a3df7ae4af33a82f4b016d748d61a92aa80abdaa6babf",
  "nonce_hex": "be940f81209fd2a12630cafe",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001176|2027-01-08T00:00:00Z|8b96bbf4a018322d3a134bb7b7136f8dbd2e6d7c7bdee9fc3980f68cbce93473",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001176 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
