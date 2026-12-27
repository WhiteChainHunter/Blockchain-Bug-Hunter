# [BBH-2026-2-000890] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000890` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `acknowledged` (partial remediation in [`8b29a060`](https://github.com/powmachina/powmachina/commit/8b29a0609f750e429fd3f45179e505cdc8af4c5c) · [`v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `aabe48071aacbc81b938587a5b0cd6d5de1bc34e4728b6f1717d1424b59e39f6` |
| **Plaintext Size** | `3686` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000890",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3686,
  "plaintext_sha256": "aabe48071aacbc81b938587a5b0cd6d5de1bc34e4728b6f1717d1424b59e39f6",
  "salt_hex": "4cc089d3431575ddd2e6238da0a214e9169b1236eca6b4c1e67035f9c15a9fd3",
  "nonce_hex": "764dd0ce26d23a6bd2237b43",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000890|2027-01-07T00:00:00Z|aabe48071aacbc81b938587a5b0cd6d5de1bc34e4728b6f1717d1424b59e39f6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000890 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
