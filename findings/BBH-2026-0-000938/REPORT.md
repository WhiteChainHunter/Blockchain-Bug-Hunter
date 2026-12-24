# [BBH-2026-0-000938] S0 Critical — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000938` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [tensorcash/bcore](https://git.tensorcash.org/tensorcash/bcore) |
| **Pinned Commit** | `089f4030e11bc1b44fa3f09066f49ced2d7828df` (`public/v1.2.7rc1`) |
| **Embargo Window** | 15 days (Sealed `2026-12-24T03:39:51Z` -> Scheduled Unlock `2027-01-08`) |
| **Disclosure Channel** | Coordinated private disclosure (channel request pending) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `29de199ae833aed4e200cec7cc999d50a239a3f880cef208334692af468a2990` |
| **Plaintext Size** | `2517` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000938",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2517,
  "plaintext_sha256": "29de199ae833aed4e200cec7cc999d50a239a3f880cef208334692af468a2990",
  "salt_hex": "6bc4624ea3281e3771d6978767c082ea77c1b05c4856bc628d01d21b4ad4a124",
  "nonce_hex": "c25c119f781424c798185e66",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000938|2027-01-08T00:00:00Z|29de199ae833aed4e200cec7cc999d50a239a3f880cef208334692af468a2990",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000938 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
