# [BBH-2026-2-001078] S2 Medium — Sealed (`DCR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `decred/dcrd` (`v2.1.x`, commit `fb1f4b708d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001078` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `a9f77a96ca3cfade1b7d5a68feaf8e276454a529655fffea5e6d281fd957d0a1` |
| **Plaintext Size** | `2013` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001078",
  "key_id": "DCR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5a3ac0a133521b43ee3fbf73ccf3a368d6bd7466427a9359394759df99cdc4b2",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:00Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2013,
  "plaintext_sha256": "a9f77a96ca3cfade1b7d5a68feaf8e276454a529655fffea5e6d281fd957d0a1",
  "salt_hex": "c2d83f05aab0b91e25e51b06ddf454d91c9e10812c254f94a6fc403cddf87d60",
  "nonce_hex": "77cbffa95608c458c633a4da",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001078|2027-01-25T00:00:00Z|a9f77a96ca3cfade1b7d5a68feaf8e276454a529655fffea5e6d281fd957d0a1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001078 --key-hex <256-hex-char-DCR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DCR-2026 --key-hex <256-hex-char-DCR-2026-key> --write
```
