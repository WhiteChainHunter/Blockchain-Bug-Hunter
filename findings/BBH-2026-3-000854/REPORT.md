# [BBH-2026-3-000854] S3 Low — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000854` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [neuralblockco/neuralblock](https://github.com/neuralblockco/neuralblock) |
| **Pinned Commit** | `c09b93f5d7b46a059f5933cfaad98afa4572c2c4` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:17Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([neuralblockco/neuralblock#9](https://github.com/neuralblockco/neuralblock/issues/9); PVR disabled on target repo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEU-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `47c98d23f1b721ed4cf7c752e10ca4b9e3ae84a7e6f7138bc856cf6a915e8ea7` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `75ba703f45804e5fbf6140723d00daf3716eb15f9ac39610806a3c348aaaf318` |
| **Plaintext Size** | `2819` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000854",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2819,
  "plaintext_sha256": "75ba703f45804e5fbf6140723d00daf3716eb15f9ac39610806a3c348aaaf318",
  "salt_hex": "941526bea3f21f6fab9182f61a1dde12ccee3e118c5410ace8b50bd6bb25d747",
  "nonce_hex": "fec80179cd5ad783c6bd1263",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000854|2027-01-07T00:00:00Z|75ba703f45804e5fbf6140723d00daf3716eb15f9ac39610806a3c348aaaf318",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000854 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
