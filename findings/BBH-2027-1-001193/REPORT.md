# [BBH-2027-1-001193] S1 High — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001193` |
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
| **Plaintext Commitment (`SHA-256`)** | `79d631edc1a9708d70de015450fdaf6ffdde4507b17583c890092c79500aa8ca` |
| **Plaintext Size** | `3377` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001193",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3377,
  "plaintext_sha256": "79d631edc1a9708d70de015450fdaf6ffdde4507b17583c890092c79500aa8ca",
  "salt_hex": "4c4ea7c35e54cda8486b8e2c76873ec668d4d2ff68ad90ac42f7643cf3f55cd9",
  "nonce_hex": "13c1214716b562db06b31705",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001193|2027-01-17T00:00:00Z|79d631edc1a9708d70de015450fdaf6ffdde4507b17583c890092c79500aa8ca",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001193 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
