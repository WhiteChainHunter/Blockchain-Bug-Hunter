# [BBH-2026-2-000686] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000686` |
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
| **Plaintext Commitment (`SHA-256`)** | `73997aa435b0370fd9db8380eac12ac341f351b766a2803976687f3fd8ca4a38` |
| **Plaintext Size** | `4025` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000686",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4025,
  "plaintext_sha256": "73997aa435b0370fd9db8380eac12ac341f351b766a2803976687f3fd8ca4a38",
  "salt_hex": "7438efc18544aeb05b883dbbeb9b48aa1b6eca48f00df3cd323ceb0bb5d9e847",
  "nonce_hex": "e5750c7edf31ad8e1853120e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000686|2027-06-23T00:00:00Z|73997aa435b0370fd9db8380eac12ac341f351b766a2803976687f3fd8ca4a38",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000686 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
