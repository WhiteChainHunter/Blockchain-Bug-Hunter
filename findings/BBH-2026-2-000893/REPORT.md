# [BBH-2026-2-000893] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000893` |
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
| **Plaintext Commitment (`SHA-256`)** | `2416d04a3f03b9f56d80beed25ca08525183dcd8f9a172399c366824f33cbfb7` |
| **Plaintext Size** | `2251` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000893",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2251,
  "plaintext_sha256": "2416d04a3f03b9f56d80beed25ca08525183dcd8f9a172399c366824f33cbfb7",
  "salt_hex": "2e734cc00f06ce897f557f29a944f410a9f2ec56f736ac9274cfc9b26c99747d",
  "nonce_hex": "5f4d6968d47cd291c27cbcd7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000893|2027-02-28T00:00:00Z|2416d04a3f03b9f56d80beed25ca08525183dcd8f9a172399c366824f33cbfb7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000893 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
