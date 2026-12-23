# [BBH-2026-1-000759] S1 High — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000759` |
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
| **Plaintext Commitment (`SHA-256`)** | `de0ca3e185a55563af440f5b63a09037edb1e35a353ecb63d6d8a9b7746e9245` |
| **Plaintext Size** | `2371` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000759",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2371,
  "plaintext_sha256": "de0ca3e185a55563af440f5b63a09037edb1e35a353ecb63d6d8a9b7746e9245",
  "salt_hex": "305fdeb616f6cc7a7e7ab991842eb4f0a18c42a98160aefd86e9f5c4b388a52b",
  "nonce_hex": "e32e61d4ae654638a15b57c6",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000759|2027-01-07T00:00:00Z|de0ca3e185a55563af440f5b63a09037edb1e35a353ecb63d6d8a9b7746e9245",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000759 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
