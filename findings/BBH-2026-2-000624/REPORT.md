# [BBH-2026-2-000624] S2 Medium — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000624` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `22f73efbd53f0b98e644bcff467ba90efa0805c3e6cd29f273df00ec87d13316` |
| **Plaintext Size** | `1559` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000624",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1559,
  "plaintext_sha256": "22f73efbd53f0b98e644bcff467ba90efa0805c3e6cd29f273df00ec87d13316",
  "salt_hex": "feaa574de60d84658a2de7fdbe3ca30d396bb2e53e7fcee547b18ff192fea477",
  "nonce_hex": "0b32a30041977451642e6d19",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000624|2027-06-23T00:00:00Z|22f73efbd53f0b98e644bcff467ba90efa0805c3e6cd29f273df00ec87d13316",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000624 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
