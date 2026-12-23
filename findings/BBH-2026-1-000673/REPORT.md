# [BBH-2026-1-000673] S1 High — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000673` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `f7133bb635143474611943103dbe788c10ade23c3c34c8e9ef9faac949bb29b7` |
| **Plaintext Size** | `5270` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000673",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5270,
  "plaintext_sha256": "f7133bb635143474611943103dbe788c10ade23c3c34c8e9ef9faac949bb29b7",
  "salt_hex": "b604e384ad65945aceeed8e27d7d9ec33eff4bae12ef4c1f0e6909444c07915e",
  "nonce_hex": "1b3f1fa823173f84517ccaeb",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000673|2027-06-23T00:00:00Z|f7133bb635143474611943103dbe788c10ade23c3c34c8e9ef9faac949bb29b7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000673 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
