# [BBH-2026-1-000734] S1 High — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000734` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `22108e4e7a93ca2c9652a0027291542a45582817f5d29c69b8a70e7ee00759f5` |
| **Plaintext Size** | `2002` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000734",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2002,
  "plaintext_sha256": "22108e4e7a93ca2c9652a0027291542a45582817f5d29c69b8a70e7ee00759f5",
  "salt_hex": "0baa0e6321a29f0049d73e318b7968d979eeee99bac5348dedff98b089a7a3a8",
  "nonce_hex": "df25d846fc0fc5c3a8341000",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000734|2027-01-07T00:00:00Z|22108e4e7a93ca2c9652a0027291542a45582817f5d29c69b8a70e7ee00759f5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000734 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
