# [BBH-2026-2-000695] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000695` |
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
| **Plaintext Commitment (`SHA-256`)** | `b23fb1cdcbcbbdf189bef37ced968ece3bdac2f876492400865a6a9930ec59c8` |
| **Plaintext Size** | `4301` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000695",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4301,
  "plaintext_sha256": "b23fb1cdcbcbbdf189bef37ced968ece3bdac2f876492400865a6a9930ec59c8",
  "salt_hex": "27f2b9ca6f9c0561aa3c1b355dd693a2fb4ad532898bbaf25557918824ade44b",
  "nonce_hex": "fd3deef1fb419b3e1f44e25e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000695|2027-06-23T00:00:00Z|b23fb1cdcbcbbdf189bef37ced968ece3bdac2f876492400865a6a9930ec59c8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000695 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
