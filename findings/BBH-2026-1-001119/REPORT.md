# [BBH-2026-1-001119] S1 High — Sealed (`ABEL-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `pqabelian/abec` (`Aconcagua (main)`, commit `35799bed12`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001119` |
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
| **Plaintext Commitment (`SHA-256`)** | `737f7153dff97278430d31fbf729b653d72e088325cc731aabef1771ef192d32` |
| **Plaintext Size** | `5609` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001119",
  "key_id": "ABEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c6b4c06d2b8eb14162dafb6144b32c18cf7621352bb6e62988ef001208c2daab",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:22Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5609,
  "plaintext_sha256": "737f7153dff97278430d31fbf729b653d72e088325cc731aabef1771ef192d32",
  "salt_hex": "d9d3befd78f9487565c3c6e5cc0b9c6c257eee20e5b1f9cb507b2fd9c00f7bb5",
  "nonce_hex": "52deb4902a489363a2938815",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001119|2027-01-25T00:00:00Z|737f7153dff97278430d31fbf729b653d72e088325cc731aabef1771ef192d32",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001119 --key-hex <256-hex-char-ABEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ABEL-2026 --key-hex <256-hex-char-ABEL-2026-key> --write
```
