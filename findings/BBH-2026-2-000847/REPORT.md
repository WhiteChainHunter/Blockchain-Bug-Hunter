# [BBH-2026-2-000847] S2 Medium — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000847` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `6fd5201b3502da7e5d0eee66f61b510630f36d7f46919cc4720a3cfddc4ce196` |
| **Plaintext Size** | `2849` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000847",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2849,
  "plaintext_sha256": "6fd5201b3502da7e5d0eee66f61b510630f36d7f46919cc4720a3cfddc4ce196",
  "salt_hex": "4357df10f7bc00cd4c1e68572665103c3403110cc766e079a940697b76d241bd",
  "nonce_hex": "be91f502bb29526c049fbd42",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000847|2027-01-07T00:00:00Z|6fd5201b3502da7e5d0eee66f61b510630f36d7f46919cc4720a3cfddc4ce196",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000847 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
