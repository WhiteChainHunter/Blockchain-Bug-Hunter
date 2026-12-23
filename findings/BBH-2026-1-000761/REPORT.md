# [BBH-2026-1-000761] S1 High — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000761` |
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
| **Plaintext Commitment (`SHA-256`)** | `fac6db38cf8ee19631b2908b607e0af79c7e254487a3490dc60fb99102b5df57` |
| **Plaintext Size** | `2356` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000761",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2356,
  "plaintext_sha256": "fac6db38cf8ee19631b2908b607e0af79c7e254487a3490dc60fb99102b5df57",
  "salt_hex": "59458202d1df223b4cd662e81d9225048d4f6b999b72c6764500170ca18083d8",
  "nonce_hex": "09a551048b18c10548856e39",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000761|2027-01-07T00:00:00Z|fac6db38cf8ee19631b2908b607e0af79c7e254487a3490dc60fb99102b5df57",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000761 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
