# [BBH-2026-2-000654] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000654` |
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
| **Plaintext Commitment (`SHA-256`)** | `ab4c2aae60ac734a5c472e53dbc995910274994591c25bcd9c4580e2d20cec27` |
| **Plaintext Size** | `1807` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000654",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1807,
  "plaintext_sha256": "ab4c2aae60ac734a5c472e53dbc995910274994591c25bcd9c4580e2d20cec27",
  "salt_hex": "2088894419ddba7b030456327f9f26082f71c4b4fe22ebdd3fa3512301b55dd1",
  "nonce_hex": "782008dcd1062fa493cb69a6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000654|2027-06-23T00:00:00Z|ab4c2aae60ac734a5c472e53dbc995910274994591c25bcd9c4580e2d20cec27",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000654 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
