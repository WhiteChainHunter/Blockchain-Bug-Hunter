# [BBH-2027-2-001184] S2 Medium — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001184` |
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
| **Plaintext Commitment (`SHA-256`)** | `773f775273f73e3d0eb437b224113ab5f503841ce7205288005e731d064682e0` |
| **Plaintext Size** | `3341` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001184",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3341,
  "plaintext_sha256": "773f775273f73e3d0eb437b224113ab5f503841ce7205288005e731d064682e0",
  "salt_hex": "58df82bdd25ade789296ed1aae896edcca3f949293cbe8026a3343fea4011f84",
  "nonce_hex": "9c04052050179279a0136bd7",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001184|2027-01-08T00:00:00Z|773f775273f73e3d0eb437b224113ab5f503841ce7205288005e731d064682e0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001184 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
