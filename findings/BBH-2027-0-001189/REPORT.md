# [BBH-2027-0-001189] S0 Critical — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-0-001189` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `ba9d4355c123924f8d6d77a38f8c0f9f7f0229fb7c83a83da99519a0d61f71c7` |
| **Plaintext Size** | `3864` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-0-001189",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3864,
  "plaintext_sha256": "ba9d4355c123924f8d6d77a38f8c0f9f7f0229fb7c83a83da99519a0d61f71c7",
  "salt_hex": "a37c8bbc462e1889f1665558a2d1e8d5d5031612f2f80b2f11b6b76507c8ca9e",
  "nonce_hex": "6f7cef43c7869686801b87d8",
  "aad": "BBH-SEAL-v1|BBH-2027-0-001189|2027-01-17T00:00:00Z|ba9d4355c123924f8d6d77a38f8c0f9f7f0229fb7c83a83da99519a0d61f71c7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-0-001189 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
