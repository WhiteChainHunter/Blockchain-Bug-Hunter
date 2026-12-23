# [BBH-2026-1-000609] S1 High — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000609` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [tari-project/tari](https://github.com/tari-project/tari) |
| **Pinned Commit** | `170ffc80a41e3bc42d4e92decec1776107c03fb4` (`v6.3.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3hxv-4359-mvwj](https://github.com/tari-project/tari/security/advisories/GHSA-3hxv-4359-mvwj)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TARI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f60ee7fff27fc26d6d97f7cd836bf1b5b57ea88463d3a648bee826317e87c68b` |
| **Plaintext Size** | `3335` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000609",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3335,
  "plaintext_sha256": "f60ee7fff27fc26d6d97f7cd836bf1b5b57ea88463d3a648bee826317e87c68b",
  "salt_hex": "80ba0d53e96b99f6e21017f6897bd6f97d1370e227bb2ad9e79833800e0c9c08",
  "nonce_hex": "cfac1f20af0770c28a174703",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000609|2027-06-23T00:00:00Z|f60ee7fff27fc26d6d97f7cd836bf1b5b57ea88463d3a648bee826317e87c68b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000609 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```
