# [BBH-2026-2-000689] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000689` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) |
| **Pinned Commit** | `6333e04110ea2b53eb13736abc62d1f9803aaacc` (`v5.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4g8c-5prg-m8qg](https://github.com/aleo-labs-protocol/snarkOS/security/advisories/GHSA-4g8c-5prg-m8qg)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALEO-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ee1b904d6e34d2581a9d6deb23dadfc2079f2cfd5b275c1f077aa75de9b3f34d` |
| **Plaintext Size** | `4638` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000689",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4638,
  "plaintext_sha256": "ee1b904d6e34d2581a9d6deb23dadfc2079f2cfd5b275c1f077aa75de9b3f34d",
  "salt_hex": "17f28f765692f2d43aa4d98075ec574e6342218f16970b5c9a00c5ed3c4421d5",
  "nonce_hex": "2925c71c541f860185c45826",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000689|2027-06-23T00:00:00Z|ee1b904d6e34d2581a9d6deb23dadfc2079f2cfd5b275c1f077aa75de9b3f34d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000689 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
