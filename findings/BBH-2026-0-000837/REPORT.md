# [BBH-2026-0-000837] S0 Critical — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000837` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `01b7bf088a5b9e91ccd672ea032067bc1670cb6d89dfd64729e33084c0991b1f` |
| **Plaintext Size** | `5219` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000837",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 5219,
  "plaintext_sha256": "01b7bf088a5b9e91ccd672ea032067bc1670cb6d89dfd64729e33084c0991b1f",
  "salt_hex": "529f4c38abbaafed929e90c0329415dab8486804acd05b54c1759e0d2e011d0a",
  "nonce_hex": "e22ea15a98d94dc0451322d2",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000837|2027-01-07T00:00:00Z|01b7bf088a5b9e91ccd672ea032067bc1670cb6d89dfd64729e33084c0991b1f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000837 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
