# [BBH-2026-2-000890] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000890` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 3686,
  "plaintext_sha256": "aabe48071aacbc81b938587a5b0cd6d5de1bc34e4728b6f1717d1424b59e39f6",
  "salt_hex": "908d298f01704b92e93f361ba7328f084da70a6dc87bcbb03f0668c8580e9f15",
  "nonce_hex": "579ba8bf36c4c42ccb0d42ed",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000890|2027-02-28T00:00:00Z|aabe48071aacbc81b938587a5b0cd6d5de1bc34e4728b6f1717d1424b59e39f6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000890 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
