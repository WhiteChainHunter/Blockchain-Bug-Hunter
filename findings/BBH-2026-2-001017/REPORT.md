# [BBH-2026-2-001017] S2 Medium — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001017` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `89db24a3d54f834058f96c6363d38fafd3372655e564395b5ced2d2e8fdf8de0` |
| **Plaintext Size** | `1743` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001017",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1743,
  "plaintext_sha256": "89db24a3d54f834058f96c6363d38fafd3372655e564395b5ced2d2e8fdf8de0",
  "salt_hex": "e17c38fe1d995019fe97af1828b8b9aa56e083d322e3969ed2e6a49662a71b1b",
  "nonce_hex": "9df601ad5d202bcdae7e6e7d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001017|2027-01-24T00:00:00Z|89db24a3d54f834058f96c6363d38fafd3372655e564395b5ced2d2e8fdf8de0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001017 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
