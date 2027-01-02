# [BBH-2027-1-001194] S1 High — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001194` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `90cd2fd4d751b015b5471a108d993a5d8e2f317b96d82861600efd42b0bec1ee` |
| **Plaintext Size** | `2574` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001194",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2574,
  "plaintext_sha256": "90cd2fd4d751b015b5471a108d993a5d8e2f317b96d82861600efd42b0bec1ee",
  "salt_hex": "c425dc13365476a6efbf41261f484e6f91b7a12a223809df07920135f97f61fb",
  "nonce_hex": "6663fad2e04303730bc91cef",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001194|2027-01-17T00:00:00Z|90cd2fd4d751b015b5471a108d993a5d8e2f317b96d82861600efd42b0bec1ee",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001194 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
