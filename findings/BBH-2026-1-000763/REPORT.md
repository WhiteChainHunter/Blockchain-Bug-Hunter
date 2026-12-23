# [BBH-2026-1-000763] S1 High — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000763` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `42d4c7e5cf1e1bd7270d81bbb32954e6c078ce58aef276289af3a738c0f98248` |
| **Plaintext Size** | `1924` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000763",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1924,
  "plaintext_sha256": "42d4c7e5cf1e1bd7270d81bbb32954e6c078ce58aef276289af3a738c0f98248",
  "salt_hex": "463298f948d625764059ad2313dfca94512036a9a8075338439c31b90592e08f",
  "nonce_hex": "358243343a9f4a0e0c0b9b00",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000763|2027-01-07T00:00:00Z|42d4c7e5cf1e1bd7270d81bbb32954e6c078ce58aef276289af3a738c0f98248",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000763 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
