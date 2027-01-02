# [BBH-2026-1-000865] S1 High — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000865` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) |
| **Pinned Commit** | `b42f5666251ac38778f766480fc9024d1d063693` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:19Z` -> Scheduled Unlock `2027-01-21`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [CrimsonLuckyLabs/Canary-Coin#30](https://github.com/CrimsonLuckyLabs/Canary-Coin/issues/30); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`v0.2.4`](https://github.com/CrimsonLuckyLabs/Canary-Coin/releases/tag/v0.2.4) · [`PR #44`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/44) · [`962574c3`](https://github.com/CrimsonLuckyLabs/Canary-Coin/commit/962574c3fceae262acfed3c81642bb9b8e83af82)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CANARY-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a86cacb6ad3306544f58f8b95a9578603f7a4008c93e8a8ccc683741758dc630` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ef38a5f495408bad207416412ab6da73e64fb892000eba7b0c5c2eb6a03a100d` |
| **Plaintext Size** | `3274` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000865",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3274,
  "plaintext_sha256": "ef38a5f495408bad207416412ab6da73e64fb892000eba7b0c5c2eb6a03a100d",
  "salt_hex": "652d963c5776bb368746d31cb7334f3f327479c39fa734c9c5ab32914f223737",
  "nonce_hex": "78452eff5a6fe254a2fbc864",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000865|2027-01-21T00:00:00Z|ef38a5f495408bad207416412ab6da73e64fb892000eba7b0c5c2eb6a03a100d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000865 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
