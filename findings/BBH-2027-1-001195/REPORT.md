# [BBH-2027-1-001195] S1 High — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001195` |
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
| **Plaintext Commitment (`SHA-256`)** | `94f421defc9ec35b29d5f3ac6eca18f258d37d7f85615a785f55474274e0f12c` |
| **Plaintext Size** | `2417` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001195",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2417,
  "plaintext_sha256": "94f421defc9ec35b29d5f3ac6eca18f258d37d7f85615a785f55474274e0f12c",
  "salt_hex": "d2935e41e3fd1f5a9010957e62a94fbaafc7c88ece0728a8ef97c1b4fece39a0",
  "nonce_hex": "b382769527e5a2c0a70ac82f",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001195|2027-01-17T00:00:00Z|94f421defc9ec35b29d5f3ac6eca18f258d37d7f85615a785f55474274e0f12c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001195 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
