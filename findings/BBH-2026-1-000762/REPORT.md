# [BBH-2026-1-000762] S1 High — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000762` |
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
| **Plaintext Commitment (`SHA-256`)** | `f3d708aed4da8f93f47c791409552c0d8e95c3136ed7831f77d63d430ce2644f` |
| **Plaintext Size** | `2262` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000762",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2262,
  "plaintext_sha256": "f3d708aed4da8f93f47c791409552c0d8e95c3136ed7831f77d63d430ce2644f",
  "salt_hex": "cbfd55f0b565fdd48b92d61a5ba75083a9a3b1d6b653dfc305a5917f5ab49187",
  "nonce_hex": "dc3ac56ae6ba84060f295fb9",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000762|2027-01-07T00:00:00Z|f3d708aed4da8f93f47c791409552c0d8e95c3136ed7831f77d63d430ce2644f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000762 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
