# [BBH-2026-1-000883] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000883` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `410e2b75014f99a0f7f21c955b9d958932e56319158618b139ba880775ae5155` |
| **Plaintext Size** | `4026` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000883",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4026,
  "plaintext_sha256": "410e2b75014f99a0f7f21c955b9d958932e56319158618b139ba880775ae5155",
  "salt_hex": "341380aa463a74dd12bd95c1afa6a9f18564788b1a0cf5b6b15462ce85825a56",
  "nonce_hex": "4b4fbc66d821c0427f5b1324",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000883|2027-01-07T00:00:00Z|410e2b75014f99a0f7f21c955b9d958932e56319158618b139ba880775ae5155",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000883 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
