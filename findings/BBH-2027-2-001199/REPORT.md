# [BBH-2027-2-001199] S2 Medium — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001199` |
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
| **Plaintext Commitment (`SHA-256`)** | `95c5d81f4e93828c58c40e59461a78376426012997f3b561547086e827a055fc` |
| **Plaintext Size** | `2291` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001199",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2291,
  "plaintext_sha256": "95c5d81f4e93828c58c40e59461a78376426012997f3b561547086e827a055fc",
  "salt_hex": "7e2ab470f0082ec7500b8641a0fe4c11f6ea0306c57fb901d5f0c5d3eaefee14",
  "nonce_hex": "37af0a6501412df948aea049",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001199|2027-01-17T00:00:00Z|95c5d81f4e93828c58c40e59461a78376426012997f3b561547086e827a055fc",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001199 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
