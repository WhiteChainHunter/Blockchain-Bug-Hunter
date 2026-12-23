# [BBH-2026-2-000623] S2 Medium — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000623` |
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
| **Plaintext Commitment (`SHA-256`)** | `c5d47a339c76ab0388177726aca3fc28faabbede624d2cc9af0a6b994f0ebd7b` |
| **Plaintext Size** | `2485` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000623",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2485,
  "plaintext_sha256": "c5d47a339c76ab0388177726aca3fc28faabbede624d2cc9af0a6b994f0ebd7b",
  "salt_hex": "19014c4370875191aa7683fb52025a1c87fe72fe2c0d602ead9f61c8a6dc7d74",
  "nonce_hex": "088d1362ee3681deb1835eb2",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000623|2027-06-23T00:00:00Z|c5d47a339c76ab0388177726aca3fc28faabbede624d2cc9af0a6b994f0ebd7b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000623 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
