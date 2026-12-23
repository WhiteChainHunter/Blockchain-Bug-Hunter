# [BBH-2026-2-000736] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000736` |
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
| **Plaintext Commitment (`SHA-256`)** | `c1585b040bc26cccf92429935150c133636aa3549c69777e3e10b46aee24f114` |
| **Plaintext Size** | `1914` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000736",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1914,
  "plaintext_sha256": "c1585b040bc26cccf92429935150c133636aa3549c69777e3e10b46aee24f114",
  "salt_hex": "b276b739dd2086ec98a74e5d988e80dc2d5fbf53e9cbeba23030bc0b20096b29",
  "nonce_hex": "f638a331ea13cf4f3143ec2d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000736|2027-01-07T00:00:00Z|c1585b040bc26cccf92429935150c133636aa3549c69777e3e10b46aee24f114",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000736 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
