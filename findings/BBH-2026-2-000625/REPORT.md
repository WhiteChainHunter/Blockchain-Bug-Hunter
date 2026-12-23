# [BBH-2026-2-000625] S2 Medium — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000625` |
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
| **Plaintext Commitment (`SHA-256`)** | `1cdf96ce824b1613d02cfe4e06e98dd147b81459ffb3424f04553743b584db5e` |
| **Plaintext Size** | `1672` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000625",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1672,
  "plaintext_sha256": "1cdf96ce824b1613d02cfe4e06e98dd147b81459ffb3424f04553743b584db5e",
  "salt_hex": "ea8f6e52c4930c731e48b81878f4493faeeae57de103264d3e132f1899298dd0",
  "nonce_hex": "7bc5e7496960b1aba3942a7d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000625|2027-06-23T00:00:00Z|1cdf96ce824b1613d02cfe4e06e98dd147b81459ffb3424f04553743b584db5e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000625 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
