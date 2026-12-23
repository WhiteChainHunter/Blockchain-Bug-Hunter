# [BBH-2026-2-000830] S2 Medium — Sealed (`BMC-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `bimbochainnetwork-gif/BimboChain-Node-Miner` (`main`, commit `58cdf3eb24`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000830` |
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
| **Plaintext Commitment (`SHA-256`)** | `06257eff49506a30dc02b54b965329efc67f380e9e8ac3239d17ade4bf07de80` |
| **Plaintext Size** | `1709` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000830",
  "key_id": "BMC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7291078e251bdacf67e267faac397d925f88b4d22af6e4806aee50de86a77e9b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1709,
  "plaintext_sha256": "06257eff49506a30dc02b54b965329efc67f380e9e8ac3239d17ade4bf07de80",
  "salt_hex": "8c6a4941b5f8f2eeffd54ae71e72b1f46449da4e7d4da7ceee8d65dc13b4c754",
  "nonce_hex": "6f0ae2d0a5509d2dd4b259c9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000830|2027-01-07T00:00:00Z|06257eff49506a30dc02b54b965329efc67f380e9e8ac3239d17ade4bf07de80",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000830 --key-hex <256-hex-char-BMC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BMC-2026 --key-hex <256-hex-char-BMC-2026-key> --write
```
