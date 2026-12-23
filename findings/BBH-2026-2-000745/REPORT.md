# [BBH-2026-2-000745] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000745` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `6c6fad2335a272fd4547670d5c564a433be29d56c93b47121c1022fa26dd2259` |
| **Plaintext Size** | `1830` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000745",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1830,
  "plaintext_sha256": "6c6fad2335a272fd4547670d5c564a433be29d56c93b47121c1022fa26dd2259",
  "salt_hex": "03c50ed5f8c5277190e28697f5b011442a4019b081916d6ba2e3b08c19e9c72a",
  "nonce_hex": "87e71136590ef10c8698dd3e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000745|2027-01-07T00:00:00Z|6c6fad2335a272fd4547670d5c564a433be29d56c93b47121c1022fa26dd2259",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000745 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
