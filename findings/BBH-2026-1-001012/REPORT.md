# [BBH-2026-1-001012] S1 High — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001012` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `9d57f3894e56e97afc162cbcf490923fa186f5d86ecc2db6aa58f403e9b10330` |
| **Plaintext Size** | `1577` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001012",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1577,
  "plaintext_sha256": "9d57f3894e56e97afc162cbcf490923fa186f5d86ecc2db6aa58f403e9b10330",
  "salt_hex": "f32e5842bcbda9c14c8169c05d7b6edc83415a47a398bccba0cd6c6ab119394c",
  "nonce_hex": "976389ba36f6a9ab3546ab5f",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001012|2027-01-24T00:00:00Z|9d57f3894e56e97afc162cbcf490923fa186f5d86ecc2db6aa58f403e9b10330",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001012 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
