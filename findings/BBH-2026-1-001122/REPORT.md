# [BBH-2026-1-001122] S1 High — Sealed (`ABEL-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `pqabelian/abec` (`Aconcagua (main)`, commit `35799bed12`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001122` |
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
| **Plaintext Commitment (`SHA-256`)** | `34a7f7efedb8c4ad8b74e524b728f177a598d01940a1aaeebd5d8a88a4340a85` |
| **Plaintext Size** | `4672` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001122",
  "key_id": "ABEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c6b4c06d2b8eb14162dafb6144b32c18cf7621352bb6e62988ef001208c2daab",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:22Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4672,
  "plaintext_sha256": "34a7f7efedb8c4ad8b74e524b728f177a598d01940a1aaeebd5d8a88a4340a85",
  "salt_hex": "ae0303219b217a5bdb72a05711a7ce91da029a08f1be5c7a68a689c9c3c30a78",
  "nonce_hex": "b8fbd34af65f9d2cd91b0462",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001122|2027-01-25T00:00:00Z|34a7f7efedb8c4ad8b74e524b728f177a598d01940a1aaeebd5d8a88a4340a85",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001122 --key-hex <256-hex-char-ABEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ABEL-2026 --key-hex <256-hex-char-ABEL-2026-key> --write
```
