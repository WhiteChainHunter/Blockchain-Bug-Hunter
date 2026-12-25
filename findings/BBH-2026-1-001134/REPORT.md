# [BBH-2026-1-001134] S1 High — Sealed (`BEAM-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `BeamMW/beam` (`master (BeamHashIII / BVM)`, commit `86a60bd5a2`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001134` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [BeamMW/beam](https://github.com/BeamMW/beam) |
| **Pinned Commit** | `86a60bd5a2d388e28b00379dc98e68994d78961c` (`master (BeamHashIII / BVM)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:26Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BEAM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c1fec1474aee28867923052ea73a7f158d0cf8340521d4de2062e938aaa696f0` |
| **Plaintext Size** | `2911` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001134",
  "key_id": "BEAM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:26Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2911,
  "plaintext_sha256": "c1fec1474aee28867923052ea73a7f158d0cf8340521d4de2062e938aaa696f0",
  "salt_hex": "080b2413c5769a0264b2f8dbd7be59339b628005f6fcb05d542645bf4899456e",
  "nonce_hex": "888573704f2535bc93eefa0e",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001134|2027-01-25T00:00:00Z|c1fec1474aee28867923052ea73a7f158d0cf8340521d4de2062e938aaa696f0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001134 --key-hex <256-hex-char-BEAM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BEAM-2026 --key-hex <256-hex-char-BEAM-2026-key> --write
```
