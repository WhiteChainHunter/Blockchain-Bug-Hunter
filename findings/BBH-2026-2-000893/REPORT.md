# [BBH-2026-2-000893] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000893` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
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
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2251,
  "plaintext_sha256": "2416d04a3f03b9f56d80beed25ca08525183dcd8f9a172399c366824f33cbfb7",
  "salt_hex": "e8a8b9935440a7f119c69dc8ef50cf549b518e6f83ffb3c044106ef164638d11",
  "nonce_hex": "7c55f117f043a56d9be23b35",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000893|2027-01-07T00:00:00Z|2416d04a3f03b9f56d80beed25ca08525183dcd8f9a172399c366824f33cbfb7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000893 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
