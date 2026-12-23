# [BBH-2026-2-000740] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000740` |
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
| **Plaintext Commitment (`SHA-256`)** | `2470dba70a1a5b2f9a27c4be2324570d2327ca4d78f5fa20eab13fe1940c7f9b` |
| **Plaintext Size** | `1524` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000740",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1524,
  "plaintext_sha256": "2470dba70a1a5b2f9a27c4be2324570d2327ca4d78f5fa20eab13fe1940c7f9b",
  "salt_hex": "a2a559bf6a5dfba61853d480084eaacb06b2f4728262c94e7e4e7bee8e6b7319",
  "nonce_hex": "bdf95ff9493b12263e0a3186",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000740|2027-01-07T00:00:00Z|2470dba70a1a5b2f9a27c4be2324570d2327ca4d78f5fa20eab13fe1940c7f9b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000740 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
