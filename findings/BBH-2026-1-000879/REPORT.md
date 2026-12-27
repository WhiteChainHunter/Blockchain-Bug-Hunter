# [BBH-2026-1-000879] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000879` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ad9f2cc3a16bf032a65994fb77de023dcfa814dab2cbe551e6180b1ee2bc2380` |
| **Plaintext Size** | `3287` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000879",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 3287,
  "plaintext_sha256": "ad9f2cc3a16bf032a65994fb77de023dcfa814dab2cbe551e6180b1ee2bc2380",
  "salt_hex": "73b84986317ed0d50a0db965dfa4e9bf772186dcdc1c52e551b13fe8a02993ea",
  "nonce_hex": "e6c94f0033226f333c8a0c51",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000879|2027-02-28T00:00:00Z|ad9f2cc3a16bf032a65994fb77de023dcfa814dab2cbe551e6180b1ee2bc2380",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000879 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
