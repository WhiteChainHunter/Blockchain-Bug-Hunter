# [BBH-2026-3-000631] S3 Low — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000631` |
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
| **Plaintext Commitment (`SHA-256`)** | `4278c4500ddd10ad0aac6e38902751c6b04be9cbcba2c0d6917acad5efd68e00` |
| **Plaintext Size** | `1547` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000631",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1547,
  "plaintext_sha256": "4278c4500ddd10ad0aac6e38902751c6b04be9cbcba2c0d6917acad5efd68e00",
  "salt_hex": "e59dbe50a85cec4c7773c1f28d0ecff718b1e49b96d48d11426c0ecac1876ebb",
  "nonce_hex": "2d3902f43a82eaa8f7fb2dba",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000631|2027-06-23T00:00:00Z|4278c4500ddd10ad0aac6e38902751c6b04be9cbcba2c0d6917acad5efd68e00",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000631 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
