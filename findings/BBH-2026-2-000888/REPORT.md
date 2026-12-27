# [BBH-2026-2-000888] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000888` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`8b29a060`](https://github.com/powmachina/powmachina/commit/8b29a0609f750e429fd3f45179e505cdc8af4c5c) · [`v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `902dfaf4c130883a0f03aee0c62234bfa120f592f77a83fdaed16ff352cd5fef` |
| **Plaintext Size** | `2298` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000888",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2298,
  "plaintext_sha256": "902dfaf4c130883a0f03aee0c62234bfa120f592f77a83fdaed16ff352cd5fef",
  "salt_hex": "60dde353e12e303e11990d2cb267043e03ef6e7f6b94b698be6fd3c919446da9",
  "nonce_hex": "573b965191a53ad2cc4139e9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000888|2027-02-28T00:00:00Z|902dfaf4c130883a0f03aee0c62234bfa120f592f77a83fdaed16ff352cd5fef",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000888 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
