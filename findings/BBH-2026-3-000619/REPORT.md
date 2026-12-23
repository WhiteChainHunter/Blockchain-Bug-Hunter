# [BBH-2026-3-000619] S3 Low — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000619` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `6abb704a6022b5435f7ffc09b15d1f1b3ca006272ec55ab8a754be008a756fe7` |
| **Plaintext Size** | `3423` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000619",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3423,
  "plaintext_sha256": "6abb704a6022b5435f7ffc09b15d1f1b3ca006272ec55ab8a754be008a756fe7",
  "salt_hex": "5e1b9c0c048637762a605cb1918755ffe05b97121a3337a1457eda260f03b146",
  "nonce_hex": "9b69aada2f20d5c3bf72e535",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000619|2027-06-23T00:00:00Z|6abb704a6022b5435f7ffc09b15d1f1b3ca006272ec55ab8a754be008a756fe7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000619 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```
