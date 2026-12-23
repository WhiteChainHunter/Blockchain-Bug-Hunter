# [BBH-2026-1-000765] S1 High — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000765` |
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
| **Plaintext Commitment (`SHA-256`)** | `ed315837e447613a310c155e112d265a3b276d3200e7d0c88bef2541fa96ef28` |
| **Plaintext Size** | `1788` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000765",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1788,
  "plaintext_sha256": "ed315837e447613a310c155e112d265a3b276d3200e7d0c88bef2541fa96ef28",
  "salt_hex": "ff1ffad63a71e4ed9334a8d795b0832f6bf455e022951c7d488173a3d25e89ef",
  "nonce_hex": "a842d2092d04cb77269f1f21",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000765|2027-01-07T00:00:00Z|ed315837e447613a310c155e112d265a3b276d3200e7d0c88bef2541fa96ef28",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000765 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
