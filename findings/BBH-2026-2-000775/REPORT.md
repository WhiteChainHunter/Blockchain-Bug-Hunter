# [BBH-2026-2-000775] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000775` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BNT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `8901ea0a8b4db308e06761cd57e8794129e37488b1f9070a7949855f8b73ae8f` |
| **Plaintext Size** | `1506` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000775",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1506,
  "plaintext_sha256": "8901ea0a8b4db308e06761cd57e8794129e37488b1f9070a7949855f8b73ae8f",
  "salt_hex": "3da33cf8bdc5df98d82c742f15d2640afb111df495d31fa531576dae4db9c791",
  "nonce_hex": "3e2c6264219cc7e66cda2b36",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000775|2027-01-07T00:00:00Z|8901ea0a8b4db308e06761cd57e8794129e37488b1f9070a7949855f8b73ae8f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000775 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
