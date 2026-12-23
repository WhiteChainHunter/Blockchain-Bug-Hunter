# [BBH-2026-2-000656] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000656` |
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
| **Plaintext Commitment (`SHA-256`)** | `af09058290cd02fc95914d7d43d647463193918c21f9281ab706afb0ca28fd4f` |
| **Plaintext Size** | `1499` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000656",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1499,
  "plaintext_sha256": "af09058290cd02fc95914d7d43d647463193918c21f9281ab706afb0ca28fd4f",
  "salt_hex": "686b0146308eb0743e42af025edec65cff5508ab1c40a86e5f366c87e3e7a84f",
  "nonce_hex": "d1f5497859a03c1a0aed1ed6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000656|2027-06-23T00:00:00Z|af09058290cd02fc95914d7d43d647463193918c21f9281ab706afb0ca28fd4f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000656 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
