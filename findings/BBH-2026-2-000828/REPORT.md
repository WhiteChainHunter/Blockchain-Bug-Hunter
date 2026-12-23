# [BBH-2026-2-000828] S2 Medium — Sealed (`BMC-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `bimbochainnetwork-gif/BimboChain-Node-Miner` (`main`, commit `58cdf3eb24`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000828` |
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
| **Plaintext Commitment (`SHA-256`)** | `34550b551d048fa2fd364f813bc29c61aabd2f304e97c0a92505a93f97c6b479` |
| **Plaintext Size** | `1900` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000828",
  "key_id": "BMC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7291078e251bdacf67e267faac397d925f88b4d22af6e4806aee50de86a77e9b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1900,
  "plaintext_sha256": "34550b551d048fa2fd364f813bc29c61aabd2f304e97c0a92505a93f97c6b479",
  "salt_hex": "17d21c4939626ad5555e5b616e6044270942eebe885d4c8354c88be8df878f7d",
  "nonce_hex": "426283a36049771dee638599",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000828|2027-01-07T00:00:00Z|34550b551d048fa2fd364f813bc29c61aabd2f304e97c0a92505a93f97c6b479",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000828 --key-hex <256-hex-char-BMC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BMC-2026 --key-hex <256-hex-char-BMC-2026-key> --write
```
