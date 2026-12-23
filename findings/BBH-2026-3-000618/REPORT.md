# [BBH-2026-3-000618] S3 Low — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000618` |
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
| **Plaintext Commitment (`SHA-256`)** | `955a70c248486f69374d23986d8e05c337657147bfc4003c2f483a1a98b177c1` |
| **Plaintext Size** | `4236` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000618",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4236,
  "plaintext_sha256": "955a70c248486f69374d23986d8e05c337657147bfc4003c2f483a1a98b177c1",
  "salt_hex": "077e550cc003d22eecd9bbcd33889583e62201e80b7825d91b884c72994d6bb3",
  "nonce_hex": "22affc3f35226cb8b1ec1109",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000618|2027-06-23T00:00:00Z|955a70c248486f69374d23986d8e05c337657147bfc4003c2f483a1a98b177c1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000618 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```
