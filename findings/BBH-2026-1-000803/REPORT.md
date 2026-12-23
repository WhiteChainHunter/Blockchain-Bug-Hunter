# [BBH-2026-1-000803] S1 High — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000803` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [rime-network/rime](https://github.com/rime-network/rime) |
| **Pinned Commit** | `2a8a98fe473353b1772b3ceeb7b7d9b3a1fbadf5` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `RIME-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `9b42fc9c973d055659b6030822d0a0435ed083ace301bb73a2d53f158fdb61a9` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2cada4822c30f67168423c6816b4356c181aa69e03757b38fd421db99283bf53` |
| **Plaintext Size** | `3096` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000803",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3096,
  "plaintext_sha256": "2cada4822c30f67168423c6816b4356c181aa69e03757b38fd421db99283bf53",
  "salt_hex": "67bce2b1f9bef56659f1098d6b8b5292b5c506c0c7c789866ea41920f9f12eea",
  "nonce_hex": "0c33aa58f26e0b8105b8957f",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000803|2027-01-07T00:00:00Z|2cada4822c30f67168423c6816b4356c181aa69e03757b38fd421db99283bf53",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000803 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
