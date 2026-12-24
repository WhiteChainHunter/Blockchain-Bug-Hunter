# [BBH-2026-1-001009] S1 High — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001009` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2f1e3daf53b0b1ce6efbb47489e110e584617542370c9798178dceacaf576c78` |
| **Plaintext Size** | `1966` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001009",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1966,
  "plaintext_sha256": "2f1e3daf53b0b1ce6efbb47489e110e584617542370c9798178dceacaf576c78",
  "salt_hex": "e44e706e6877470d8a97a3dbc8d92aecdb7568234c252614e34672d04a51acf0",
  "nonce_hex": "94ed551c2579f577bce067cf",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001009|2027-01-24T00:00:00Z|2f1e3daf53b0b1ce6efbb47489e110e584617542370c9798178dceacaf576c78",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001009 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
