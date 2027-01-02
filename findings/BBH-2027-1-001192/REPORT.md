# [BBH-2027-1-001192] S1 High — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001192` |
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
| **Plaintext Commitment (`SHA-256`)** | `2107e2eb6d340e09bb2f7cd4c5a53281e0ae942f26cccb226a4369dde84e3489` |
| **Plaintext Size** | `2964` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001192",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2964,
  "plaintext_sha256": "2107e2eb6d340e09bb2f7cd4c5a53281e0ae942f26cccb226a4369dde84e3489",
  "salt_hex": "f3b95946c101d17989d6187e8e842ed832f5915690013978e3fde2c48aefff14",
  "nonce_hex": "d578c7ef55004ca7911951ba",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001192|2027-01-17T00:00:00Z|2107e2eb6d340e09bb2f7cd4c5a53281e0ae942f26cccb226a4369dde84e3489",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001192 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
