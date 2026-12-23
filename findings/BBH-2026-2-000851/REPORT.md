# [BBH-2026-2-000851] S2 Medium — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000851` |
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
| **Plaintext Commitment (`SHA-256`)** | `0e7a51b45e8a1864922ec6de86aeb3a91f5191f7df2c549e42d551514b13ed5d` |
| **Plaintext Size** | `2805` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000851",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2805,
  "plaintext_sha256": "0e7a51b45e8a1864922ec6de86aeb3a91f5191f7df2c549e42d551514b13ed5d",
  "salt_hex": "5f67946672874a41cdc4cae532cb227b84c34c4134875dedaf7c92b00cb2432c",
  "nonce_hex": "9c559e4b518add41d445c5bb",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000851|2027-01-07T00:00:00Z|0e7a51b45e8a1864922ec6de86aeb3a91f5191f7df2c549e42d551514b13ed5d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000851 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
