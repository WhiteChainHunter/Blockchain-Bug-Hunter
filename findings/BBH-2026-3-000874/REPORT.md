# [BBH-2026-3-000874] S3 Low — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000874` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) |
| **Pinned Commit** | `b42f5666251ac38778f766480fc9024d1d063693` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:19Z` -> Scheduled Unlock `2027-01-21`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [CrimsonLuckyLabs/Canary-Coin#30](https://github.com/CrimsonLuckyLabs/Canary-Coin/issues/30); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`v0.2.4`](https://github.com/CrimsonLuckyLabs/Canary-Coin/releases/tag/v0.2.4) · [`PR #47`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/47) · [`426b28c5`](https://github.com/CrimsonLuckyLabs/Canary-Coin/commit/426b28c58d0279005cbc81161412473859cb7dbc)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CANARY-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a86cacb6ad3306544f58f8b95a9578603f7a4008c93e8a8ccc683741758dc630` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `9cb562b00f450156a15773cc8b0f360eb9b4e1a292cfea0f0900e3fc51b6b864` |
| **Plaintext Size** | `1641` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000874",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1641,
  "plaintext_sha256": "9cb562b00f450156a15773cc8b0f360eb9b4e1a292cfea0f0900e3fc51b6b864",
  "salt_hex": "a0f2446f48cf013d8e0f5f9739f2115b4dec1bf36383ac1954eb8a81bb399a29",
  "nonce_hex": "ea0906fb98ee8533ad9b8932",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000874|2027-01-21T00:00:00Z|9cb562b00f450156a15773cc8b0f360eb9b4e1a292cfea0f0900e3fc51b6b864",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000874 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
