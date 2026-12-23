# [BBH-2026-2-000829] S2 Medium — Sealed (`BMC-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `bimbochainnetwork-gif/BimboChain-Node-Miner` (`main`, commit `58cdf3eb24`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000829` |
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
| **Plaintext Commitment (`SHA-256`)** | `0f05ecab4075bb00dce8a214b44c25113c7eff1c033c64f139b4775c2e069976` |
| **Plaintext Size** | `1709` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000829",
  "key_id": "BMC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7291078e251bdacf67e267faac397d925f88b4d22af6e4806aee50de86a77e9b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1709,
  "plaintext_sha256": "0f05ecab4075bb00dce8a214b44c25113c7eff1c033c64f139b4775c2e069976",
  "salt_hex": "aeb604c7787eb385706575b1f1fc21237e7207e0f6a1f6c92bedc3d1e767a9cb",
  "nonce_hex": "de91910b80373ef3867f7c41",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000829|2027-01-07T00:00:00Z|0f05ecab4075bb00dce8a214b44c25113c7eff1c033c64f139b4775c2e069976",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000829 --key-hex <256-hex-char-BMC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BMC-2026 --key-hex <256-hex-char-BMC-2026-key> --write
```
