# [BBH-2026-2-000690] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000690` |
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
| **Plaintext Commitment (`SHA-256`)** | `3f3fa19d32d92af014f98a20588d482849725cd3c860dfc0cf7481c85b6b260e` |
| **Plaintext Size** | `4129` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000690",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4129,
  "plaintext_sha256": "3f3fa19d32d92af014f98a20588d482849725cd3c860dfc0cf7481c85b6b260e",
  "salt_hex": "214e5114a7a3939a8d638d7b1738cdef6c6d00a0251cc2bb27c82d7e1939b9f6",
  "nonce_hex": "c5e49cd683343c7374947bd3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000690|2027-06-23T00:00:00Z|3f3fa19d32d92af014f98a20588d482849725cd3c860dfc0cf7481c85b6b260e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000690 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
