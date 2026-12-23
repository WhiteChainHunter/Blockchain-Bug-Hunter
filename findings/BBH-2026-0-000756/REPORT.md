# [BBH-2026-0-000756] S0 Critical — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000756` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `5fa0d88f831b2c9ac6d36d078dfe9b16cb5571708a36808db85fb9cda73f1a59` |
| **Plaintext Size** | `2731` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000756",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2731,
  "plaintext_sha256": "5fa0d88f831b2c9ac6d36d078dfe9b16cb5571708a36808db85fb9cda73f1a59",
  "salt_hex": "1d94cee29bf972e59aa150c8ee23b99931b6fd4c18cb1297690ccea72258d880",
  "nonce_hex": "9874499710118596b762dd60",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000756|2027-01-07T00:00:00Z|5fa0d88f831b2c9ac6d36d078dfe9b16cb5571708a36808db85fb9cda73f1a59",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000756 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
