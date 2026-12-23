# [BBH-2026-2-000852] S2 Medium — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000852` |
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
| **Plaintext Commitment (`SHA-256`)** | `1e5949fa24d693af642e57794398c63ae5b85fd2d184340cefb41eb54e032770` |
| **Plaintext Size** | `4354` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000852",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4354,
  "plaintext_sha256": "1e5949fa24d693af642e57794398c63ae5b85fd2d184340cefb41eb54e032770",
  "salt_hex": "3185945e308503e1f583616c9b1a2db48ebc333b32ed3ca8f1c2a3453f610cbf",
  "nonce_hex": "c6589c67eb69d600da1f8777",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000852|2027-01-07T00:00:00Z|1e5949fa24d693af642e57794398c63ae5b85fd2d184340cefb41eb54e032770",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000852 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
