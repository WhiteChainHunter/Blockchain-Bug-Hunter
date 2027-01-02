# [BBH-2027-2-001197] S2 Medium — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001197` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [shaicoin/shaicoin](https://github.com/shaicoin/shaicoin) |
| **Pinned Commit** | `08797d2a17cc7e4123bd59a1a1598d44a441726e` (`master (RandomX-v2)`) |
| **Embargo Window** | 15 days (Sealed `2027-01-02T04:40:41Z` -> Scheduled Unlock `2027-01-17`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `shaicoin/shaicoin`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SHAI-2027` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3a94b9947a88cff59d06bbfc0566fdd2c5af5a2c84223babb0248c1bc0a6a086` |
| **Plaintext Size** | `2191` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001197",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2191,
  "plaintext_sha256": "3a94b9947a88cff59d06bbfc0566fdd2c5af5a2c84223babb0248c1bc0a6a086",
  "salt_hex": "cc842e35f926592db1e26e8b89090a04050788c29d379cd2c101295d4767ad09",
  "nonce_hex": "4cdb0950514f51d0a3d5ba09",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001197|2027-01-17T00:00:00Z|3a94b9947a88cff59d06bbfc0566fdd2c5af5a2c84223babb0248c1bc0a6a086",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001197 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
