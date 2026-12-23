# [BBH-2026-1-000608] S1 High — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000608` |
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
| **Plaintext Commitment (`SHA-256`)** | `0dc23b0c54f647db2f8519b025bf5f675db0873a5cddfc3eb0e46bce2f8cf127` |
| **Plaintext Size** | `4847` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000608",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4847,
  "plaintext_sha256": "0dc23b0c54f647db2f8519b025bf5f675db0873a5cddfc3eb0e46bce2f8cf127",
  "salt_hex": "fe975566742b51cc5a53f58c7d2de6f16686732bf538b9c2db529e3846311890",
  "nonce_hex": "951a7aebd88f5f6febd4168c",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000608|2027-06-23T00:00:00Z|0dc23b0c54f647db2f8519b025bf5f675db0873a5cddfc3eb0e46bce2f8cf127",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000608 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```
