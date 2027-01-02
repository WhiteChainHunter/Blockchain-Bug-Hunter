# [BBH-2027-3-001201] S3 Low — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-3-001201` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `a67840616305bed12a4eae654ab92d0dc0b897e6b573e689519c114673eb931a` |
| **Plaintext Size** | `3225` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-3-001201",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3225,
  "plaintext_sha256": "a67840616305bed12a4eae654ab92d0dc0b897e6b573e689519c114673eb931a",
  "salt_hex": "fc6d6e18f4766d8d7544df1f8b07f4bf83429e197ba7b517eaf0ef8519375079",
  "nonce_hex": "ae0702ed47ebafd65ab6debc",
  "aad": "BBH-SEAL-v1|BBH-2027-3-001201|2027-01-17T00:00:00Z|a67840616305bed12a4eae654ab92d0dc0b897e6b573e689519c114673eb931a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-3-001201 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
