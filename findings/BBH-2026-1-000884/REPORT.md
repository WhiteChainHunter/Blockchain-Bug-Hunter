# [BBH-2026-1-000884] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000884` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `3527c19fab14525b2c02a421c81fc8add43ca28bf471489f8b54fa6ad2057000` |
| **Plaintext Size** | `4541` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000884",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 4541,
  "plaintext_sha256": "3527c19fab14525b2c02a421c81fc8add43ca28bf471489f8b54fa6ad2057000",
  "salt_hex": "b2273a3f82fcf2f6cab4bc2f829dad830706433d95c3e484920482edc2e707e9",
  "nonce_hex": "d359cbd19ff76147b3486dab",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000884|2027-02-28T00:00:00Z|3527c19fab14525b2c02a421c81fc8add43ca28bf471489f8b54fa6ad2057000",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000884 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
