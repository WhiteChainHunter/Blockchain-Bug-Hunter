# [BBH-2026-0-000757] S0 Critical — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000757` |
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
| **Plaintext Commitment (`SHA-256`)** | `2783ba4ecea516673542086e64fc1d980aee65006f0116aaf98bfa1e7403d4a2` |
| **Plaintext Size** | `2632` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000757",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2632,
  "plaintext_sha256": "2783ba4ecea516673542086e64fc1d980aee65006f0116aaf98bfa1e7403d4a2",
  "salt_hex": "c39152a7fe12f231960c4911c6571f062fed81de3637d3e7b5258c89627a4d5a",
  "nonce_hex": "ac4b7013c54e26d0bdd1229c",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000757|2027-01-07T00:00:00Z|2783ba4ecea516673542086e64fc1d980aee65006f0116aaf98bfa1e7403d4a2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000757 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
