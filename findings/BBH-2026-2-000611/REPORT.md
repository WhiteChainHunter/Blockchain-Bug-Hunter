# [BBH-2026-2-000611] S2 Medium — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000611` |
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
| **Plaintext Commitment (`SHA-256`)** | `aa46307f9ac61faea93030546912be68390448cd4a1600ff9f620573d654d3ca` |
| **Plaintext Size** | `5565` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000611",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5565,
  "plaintext_sha256": "aa46307f9ac61faea93030546912be68390448cd4a1600ff9f620573d654d3ca",
  "salt_hex": "8d2fd46a66f4c31cfbfc4e5005160e7c5cf4a699b6c5e16f6b072de7eef2b50b",
  "nonce_hex": "fa4796742c2a8c4d95bf2863",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000611|2027-06-23T00:00:00Z|aa46307f9ac61faea93030546912be68390448cd4a1600ff9f620573d654d3ca",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000611 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```
