# [BBH-2026-3-000637] S3 Low — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000637` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `c02136433cfcd8c1850c2cdf9561831304b7500c213a13a36fce74e25b53119b` |
| **Plaintext Size** | `1966` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000637",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1966,
  "plaintext_sha256": "c02136433cfcd8c1850c2cdf9561831304b7500c213a13a36fce74e25b53119b",
  "salt_hex": "75a618db39b0b3510abfd3681eaeb3ce4212b0d5020fcc294c3a64ff7797506f",
  "nonce_hex": "d0665f2b9b40123242020758",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000637|2027-06-23T00:00:00Z|c02136433cfcd8c1850c2cdf9561831304b7500c213a13a36fce74e25b53119b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000637 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
