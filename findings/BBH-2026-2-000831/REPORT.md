# [BBH-2026-2-000831] S2 Medium — Sealed (`BMC-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `bimbochainnetwork-gif/BimboChain-Node-Miner` (`main`, commit `58cdf3eb24`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000831` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [bimbochainnetwork-gif/BimboChain-Node-Miner](https://github.com/bimbochainnetwork-gif/BimboChain-Node-Miner) |
| **Pinned Commit** | `58cdf3eb248ee1351e6c5740ecdb745bbcb94357` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BMC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b878a187df824727c5ed598c14b3d29efd07086eadb3812a97bebd3459ce7cae` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `afcfd5da7aa569a0e5a87dd82293843cf05637716007f221669939679151e3fd` |
| **Plaintext Size** | `2102` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000831",
  "key_id": "BMC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7291078e251bdacf67e267faac397d925f88b4d22af6e4806aee50de86a77e9b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2102,
  "plaintext_sha256": "afcfd5da7aa569a0e5a87dd82293843cf05637716007f221669939679151e3fd",
  "salt_hex": "13f4943e161eba2bf844b6828a9c431b208787cbd0337932e4d6c5365d963644",
  "nonce_hex": "0d0dd24171917adf0a72ed41",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000831|2027-01-07T00:00:00Z|afcfd5da7aa569a0e5a87dd82293843cf05637716007f221669939679151e3fd",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000831 --key-hex <256-hex-char-BMC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BMC-2026 --key-hex <256-hex-char-BMC-2026-key> --write
```
