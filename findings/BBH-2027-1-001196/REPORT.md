# [BBH-2027-1-001196] S1 High — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001196` |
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
| **Plaintext Commitment (`SHA-256`)** | `6e094160cc4ac10d14ec7b6f917b4aa89f3dad3ad77275eba47ef1dcdd41e27c` |
| **Plaintext Size** | `2214` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001196",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2214,
  "plaintext_sha256": "6e094160cc4ac10d14ec7b6f917b4aa89f3dad3ad77275eba47ef1dcdd41e27c",
  "salt_hex": "913a428946e555e1a7f2d81ecafae79b8a091c217984729fde6dc9fa7a0b4ffc",
  "nonce_hex": "c503386bc5ba6c6353da6d88",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001196|2027-01-17T00:00:00Z|6e094160cc4ac10d14ec7b6f917b4aa89f3dad3ad77275eba47ef1dcdd41e27c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001196 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
