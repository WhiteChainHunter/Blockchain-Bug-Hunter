# [BBH-2026-0-000755] S0 Critical — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000755` |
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
| **Plaintext Commitment (`SHA-256`)** | `6c22b5eb04a08ac007307f0b285509caad465dab4aa25e913ba8735fd2ecd43a` |
| **Plaintext Size** | `2321` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000755",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2321,
  "plaintext_sha256": "6c22b5eb04a08ac007307f0b285509caad465dab4aa25e913ba8735fd2ecd43a",
  "salt_hex": "25c7f3895acaf157966df0c5835ac0765bb7a00a12804fcd63daaf74e5e8acfb",
  "nonce_hex": "d81796638feb48e3606723e6",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000755|2027-01-07T00:00:00Z|6c22b5eb04a08ac007307f0b285509caad465dab4aa25e913ba8735fd2ecd43a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000755 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
