# [BBH-2026-2-000692] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000692` |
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
| **Plaintext Commitment (`SHA-256`)** | `153f706cefa4f4a3d44407b58ac8b0f124f1d08864c49ca0969f678112bfc80c` |
| **Plaintext Size** | `3687` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000692",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3687,
  "plaintext_sha256": "153f706cefa4f4a3d44407b58ac8b0f124f1d08864c49ca0969f678112bfc80c",
  "salt_hex": "78ce64330f86e09313a9abbbc86d552a8ae3049f32c30ba16e0620090111309f",
  "nonce_hex": "1014ef63e68f63afa47a0d12",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000692|2027-06-23T00:00:00Z|153f706cefa4f4a3d44407b58ac8b0f124f1d08864c49ca0969f678112bfc80c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000692 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
