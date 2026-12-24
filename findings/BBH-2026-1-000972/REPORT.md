# [BBH-2026-1-000972] S1 High — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000972` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [super-quantum/qubitcoin](https://github.com/super-quantum/qubitcoin) |
| **Pinned Commit** | `6c4f95a4c9b8975526fc7cb2eb32c721ab178cde` (`main`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official security email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QBIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `038b5555c7ed36a30f5013b8511f1785934c03afa69c1fb379ccdd6fab12d735` |
| **Plaintext Size** | `1566` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000972",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1566,
  "plaintext_sha256": "038b5555c7ed36a30f5013b8511f1785934c03afa69c1fb379ccdd6fab12d735",
  "salt_hex": "0202b7b97b5d955222ff81374338ef27c0651ae52d4d70aa7cf6e3ded232f4f6",
  "nonce_hex": "fe45ef0ab819fa76ebea718a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000972|2027-01-24T00:00:00Z|038b5555c7ed36a30f5013b8511f1785934c03afa69c1fb379ccdd6fab12d735",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000972 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
