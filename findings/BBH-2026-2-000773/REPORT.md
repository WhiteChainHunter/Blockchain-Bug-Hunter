# [BBH-2026-2-000773] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000773` |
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
| **Plaintext Commitment (`SHA-256`)** | `529390a538bbdfb7a6ab668c85ab28dc32daf2eda5874da077fe538da148979b` |
| **Plaintext Size** | `1574` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000773",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1574,
  "plaintext_sha256": "529390a538bbdfb7a6ab668c85ab28dc32daf2eda5874da077fe538da148979b",
  "salt_hex": "cec3e98d5c3ce822ba0ab1658a676d4f41c3d77be98b438e1c3db18f45986c91",
  "nonce_hex": "7c8fe234a9dffe5e65df4be1",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000773|2027-01-07T00:00:00Z|529390a538bbdfb7a6ab668c85ab28dc32daf2eda5874da077fe538da148979b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000773 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
