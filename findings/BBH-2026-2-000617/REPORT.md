# [BBH-2026-2-000617] S2 Medium — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000617` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `57d914c732d91641b34bf106e52c0a1ee4ec1fc7b5cef29a24c3b7271f5053c3` |
| **Plaintext Size** | `5093` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000617",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5093,
  "plaintext_sha256": "57d914c732d91641b34bf106e52c0a1ee4ec1fc7b5cef29a24c3b7271f5053c3",
  "salt_hex": "b921cc357a898a42706727a20f3f0e5d3047254edbb248906dcd7e27c19e58fa",
  "nonce_hex": "d73afd40f06d76d4e57046a8",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000617|2027-06-23T00:00:00Z|57d914c732d91641b34bf106e52c0a1ee4ec1fc7b5cef29a24c3b7271f5053c3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000617 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```
