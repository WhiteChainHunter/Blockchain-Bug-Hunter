# [BBH-2026-1-000950] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000950` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `56083c6923b74a9d26513e1a36b6d31c285d026ebf0a77bb21dcec73325c51ca` |
| **Plaintext Size** | `2376` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000950",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2376,
  "plaintext_sha256": "56083c6923b74a9d26513e1a36b6d31c285d026ebf0a77bb21dcec73325c51ca",
  "salt_hex": "9e9fe7f62362494f1688e7df499e9fd8518702719b332b8dde85de250a31fecb",
  "nonce_hex": "30f91f47ba16f7494c174197",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000950|2027-01-08T00:00:00Z|56083c6923b74a9d26513e1a36b6d31c285d026ebf0a77bb21dcec73325c51ca",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000950 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
