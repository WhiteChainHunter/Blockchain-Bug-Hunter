# [BBH-2026-2-000687] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000687` |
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
| **Plaintext Commitment (`SHA-256`)** | `1b27bd0fdd5a02deb7dd0fd706dbe4889061b1a46fdebfa7deb19416de1ce91e` |
| **Plaintext Size** | `3228` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000687",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3228,
  "plaintext_sha256": "1b27bd0fdd5a02deb7dd0fd706dbe4889061b1a46fdebfa7deb19416de1ce91e",
  "salt_hex": "6ad3add25db536a1127c8f6c67079773b15af32f5ce1233b9cfac3ca54e8d90f",
  "nonce_hex": "2db64cf8471f5a31b512775a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000687|2027-06-23T00:00:00Z|1b27bd0fdd5a02deb7dd0fd706dbe4889061b1a46fdebfa7deb19416de1ce91e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000687 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
