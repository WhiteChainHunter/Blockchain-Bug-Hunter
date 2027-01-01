# [BBH-2027-2-001185] S2 Medium — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001185` |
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
| **Plaintext Commitment (`SHA-256`)** | `0a418dacb99f1cf054dccbc11d67b83fdaa5fb2596720f7a41efd169111b0ea0` |
| **Plaintext Size** | `3706` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001185",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3706,
  "plaintext_sha256": "0a418dacb99f1cf054dccbc11d67b83fdaa5fb2596720f7a41efd169111b0ea0",
  "salt_hex": "d23e58d732f6e037553d18fc18b6bb80bfbf1725a1db46a6c23f378f103aa8d2",
  "nonce_hex": "4c114c963c4112f59a78a621",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001185|2027-01-08T00:00:00Z|0a418dacb99f1cf054dccbc11d67b83fdaa5fb2596720f7a41efd169111b0ea0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001185 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
