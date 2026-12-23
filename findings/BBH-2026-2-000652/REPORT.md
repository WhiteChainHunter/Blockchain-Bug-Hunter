# [BBH-2026-2-000652] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000652` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3cba438c0ee1931a0b69c7d410a36483253bab3137b5ec3e8ac6e11662b14aba` |
| **Plaintext Size** | `2493` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000652",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2493,
  "plaintext_sha256": "3cba438c0ee1931a0b69c7d410a36483253bab3137b5ec3e8ac6e11662b14aba",
  "salt_hex": "da8c1b8e35e948c7f4da7abaadfbaec5dafe114c8791b33739e5f75058f2a226",
  "nonce_hex": "709657e115215df5dc0c990c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000652|2027-06-23T00:00:00Z|3cba438c0ee1931a0b69c7d410a36483253bab3137b5ec3e8ac6e11662b14aba",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000652 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
