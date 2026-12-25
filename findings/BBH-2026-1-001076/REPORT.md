# [BBH-2026-1-001076] S1 High — Sealed (`DCR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `decred/dcrd` (`v2.1.x`, commit `fb1f4b708d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001076` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [decred/dcrd](https://github.com/decred/dcrd) |
| **Pinned Commit** | `fb1f4b708dc40e67070aef3dcc0008c31491e8a3` (`v2.1.x`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:00Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `DCR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5a3ac0a133521b43ee3fbf73ccf3a368d6bd7466427a9359394759df99cdc4b2` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2324950ef85e59f6962fbd28440c469ad51f0f695b6485ef24a40836670f76e5` |
| **Plaintext Size** | `4909` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001076",
  "key_id": "DCR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5a3ac0a133521b43ee3fbf73ccf3a368d6bd7466427a9359394759df99cdc4b2",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:00Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4909,
  "plaintext_sha256": "2324950ef85e59f6962fbd28440c469ad51f0f695b6485ef24a40836670f76e5",
  "salt_hex": "a5272c9c9801947ddf9eee4e7061e98e9722912f9aed3973f05e480d419cfba6",
  "nonce_hex": "847c6da2eecc783785fd469f",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001076|2027-01-25T00:00:00Z|2324950ef85e59f6962fbd28440c469ad51f0f695b6485ef24a40836670f76e5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001076 --key-hex <256-hex-char-DCR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DCR-2026 --key-hex <256-hex-char-DCR-2026-key> --write
```
