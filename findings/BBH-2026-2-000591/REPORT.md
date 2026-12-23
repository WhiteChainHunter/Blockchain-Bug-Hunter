# [BBH-2026-2-000591] S2 Medium — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000591` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [sei-protocol/sei-chain](https://github.com/sei-protocol/sei-chain) |
| **Pinned Commit** | `ffdd5766e480d13aaf436ea5353cd756c8dec49a` (`v6.8.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SEI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d055848eb78e17697b7d59bb806d7b1069bcaac5e8d50cf0bbdaaeb88351349e` |
| **Plaintext Size** | `4441` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000591",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4441,
  "plaintext_sha256": "d055848eb78e17697b7d59bb806d7b1069bcaac5e8d50cf0bbdaaeb88351349e",
  "salt_hex": "6960b87afb6738d69ba0f1e7de8fbf9a4b1b242c64de9ea6af725380e4f99d69",
  "nonce_hex": "8ed921b4fc2cd68ac825837f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000591|2027-06-23T00:00:00Z|d055848eb78e17697b7d59bb806d7b1069bcaac5e8d50cf0bbdaaeb88351349e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000591 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
