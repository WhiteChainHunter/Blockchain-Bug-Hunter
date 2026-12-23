# [BBH-2026-3-000620] S3 Low — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000620` |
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
| **Plaintext Commitment (`SHA-256`)** | `888c48cdfac0cabdaf8697e58f2f45d439fac4ef7ec92d9a59eddc0f2f5a4587` |
| **Plaintext Size** | `4185` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000620",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4185,
  "plaintext_sha256": "888c48cdfac0cabdaf8697e58f2f45d439fac4ef7ec92d9a59eddc0f2f5a4587",
  "salt_hex": "8419c34e64d482e898202ab470637a20d2cda28ec11469fa143a13e7670e8ae8",
  "nonce_hex": "5fede40a727c579e18be16f4",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000620|2027-06-23T00:00:00Z|888c48cdfac0cabdaf8697e58f2f45d439fac4ef7ec92d9a59eddc0f2f5a4587",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000620 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```
