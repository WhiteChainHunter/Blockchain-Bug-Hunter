# [BBH-2026-2-000627] S2 Medium — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000627` |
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
| **Plaintext Commitment (`SHA-256`)** | `45d387216bbb5d86ed5d4e3e10b3c34d4f13c264c7d1922f9423717521f0ef5d` |
| **Plaintext Size** | `1663` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000627",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1663,
  "plaintext_sha256": "45d387216bbb5d86ed5d4e3e10b3c34d4f13c264c7d1922f9423717521f0ef5d",
  "salt_hex": "b6b2ce465217ab7950d919b4e905fa937ef3735418975ee3780a5f3d55dac0a4",
  "nonce_hex": "7d065d76313f1a494379495b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000627|2027-06-23T00:00:00Z|45d387216bbb5d86ed5d4e3e10b3c34d4f13c264c7d1922f9423717521f0ef5d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000627 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
