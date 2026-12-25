# [BBH-2026-3-001123] S3 Low — Sealed (`ABEL-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `pqabelian/abec` (`Aconcagua (main)`, commit `35799bed12`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001123` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `1291a715802e33d27262acfb53b274f912dd20fa8d3e6a107ecc32c543d6fb80` |
| **Plaintext Size** | `2786` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001123",
  "key_id": "ABEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c6b4c06d2b8eb14162dafb6144b32c18cf7621352bb6e62988ef001208c2daab",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:22Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2786,
  "plaintext_sha256": "1291a715802e33d27262acfb53b274f912dd20fa8d3e6a107ecc32c543d6fb80",
  "salt_hex": "0b16bbb6ea46212fa53b6c7e342de6afbc2038f0294f6cf277e01b4e1fa3ee02",
  "nonce_hex": "3ca2e1dbf5a47f50604ad4d0",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001123|2027-01-25T00:00:00Z|1291a715802e33d27262acfb53b274f912dd20fa8d3e6a107ecc32c543d6fb80",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001123 --key-hex <256-hex-char-ABEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ABEL-2026 --key-hex <256-hex-char-ABEL-2026-key> --write
```
