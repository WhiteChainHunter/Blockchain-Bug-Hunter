# [BBH-2026-2-000826] S2 Medium — Sealed (`BMC-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `bimbochainnetwork-gif/BimboChain-Node-Miner` (`main`, commit `58cdf3eb24`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000826` |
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
| **Plaintext Commitment (`SHA-256`)** | `23ade3ae6dc98db4b4b4109326406eb88265c6aba1a508a15d7108883d2ec500` |
| **Plaintext Size** | `1767` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000826",
  "key_id": "BMC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7291078e251bdacf67e267faac397d925f88b4d22af6e4806aee50de86a77e9b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1767,
  "plaintext_sha256": "23ade3ae6dc98db4b4b4109326406eb88265c6aba1a508a15d7108883d2ec500",
  "salt_hex": "380d0b79a80d6f57f258139585e4d19fa566b69a43f60d2c2428275d09fc1729",
  "nonce_hex": "80d235a6abc9b02a99905806",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000826|2027-01-07T00:00:00Z|23ade3ae6dc98db4b4b4109326406eb88265c6aba1a508a15d7108883d2ec500",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000826 --key-hex <256-hex-char-BMC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BMC-2026 --key-hex <256-hex-char-BMC-2026-key> --write
```
