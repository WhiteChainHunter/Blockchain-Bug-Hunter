# [BBH-2026-1-001120] S1 High — Sealed (`ABEL-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `pqabelian/abec` (`Aconcagua (main)`, commit `35799bed12`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001120` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [pqabelian/abec](https://github.com/pqabelian/abec) |
| **Pinned Commit** | `35799bed12f326b10df8227aa93646c563d79cb7` (`Aconcagua (main)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:22Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | Coordinated private disclosure via GitHub PVR / official SECURITY.md channel (pending daily PVR quota reset) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ABEL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c6b4c06d2b8eb14162dafb6144b32c18cf7621352bb6e62988ef001208c2daab` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e8e7e2f2163db9b9a7fcf50710cdbf91e3bd5d6488a500268a3c3222c536116e` |
| **Plaintext Size** | `4620` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001120",
  "key_id": "ABEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c6b4c06d2b8eb14162dafb6144b32c18cf7621352bb6e62988ef001208c2daab",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:22Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4620,
  "plaintext_sha256": "e8e7e2f2163db9b9a7fcf50710cdbf91e3bd5d6488a500268a3c3222c536116e",
  "salt_hex": "335ddc824e76e263ebc7301ed6d249246b882a6196da17f259b05b2596f8b3e8",
  "nonce_hex": "f9da2cb939db0e27a830b925",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001120|2027-01-25T00:00:00Z|e8e7e2f2163db9b9a7fcf50710cdbf91e3bd5d6488a500268a3c3222c536116e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001120 --key-hex <256-hex-char-ABEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ABEL-2026 --key-hex <256-hex-char-ABEL-2026-key> --write
```
