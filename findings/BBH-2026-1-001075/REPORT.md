# [BBH-2026-1-001075] S1 High — Sealed (`DCR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `decred/dcrd` (`v2.1.x`, commit `fb1f4b708d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001075` |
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
| **Plaintext Commitment (`SHA-256`)** | `a667e21ad13133cd00077dab947a8bda500fdc9beabd1587c396b10c252d78b9` |
| **Plaintext Size** | `5124` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001075",
  "key_id": "DCR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5a3ac0a133521b43ee3fbf73ccf3a368d6bd7466427a9359394759df99cdc4b2",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:00Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5124,
  "plaintext_sha256": "a667e21ad13133cd00077dab947a8bda500fdc9beabd1587c396b10c252d78b9",
  "salt_hex": "e82dbbfd7d061348a22f4b240450d910c934e18c19be0b9984c182cf653dbb3e",
  "nonce_hex": "2cca9f8e5a45e3d1658d5949",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001075|2027-01-25T00:00:00Z|a667e21ad13133cd00077dab947a8bda500fdc9beabd1587c396b10c252d78b9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001075 --key-hex <256-hex-char-DCR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DCR-2026 --key-hex <256-hex-char-DCR-2026-key> --write
```
