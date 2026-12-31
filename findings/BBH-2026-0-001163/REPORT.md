# [BBH-2026-0-001163] S0 Critical — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001163` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [XDagger/xdagj](https://github.com/XDagger/xdagj) |
| **Pinned Commit** | `ac2c145711dd989e6f14cd2f39c7160aade43d50` (`master (v0.8.4)`) |
| **Embargo Window** | 15 days (Sealed `2026-12-31T07:57:34Z` -> Scheduled Unlock `2027-01-15`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `XDagger/xdagj`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `XDAG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2044a2165e48313843ec5369d575d7bc4d0ee6fe35f6ecb5ca4886293f9c3d6b` |
| **Plaintext Size** | `3685` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001163",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3685,
  "plaintext_sha256": "2044a2165e48313843ec5369d575d7bc4d0ee6fe35f6ecb5ca4886293f9c3d6b",
  "salt_hex": "469bbf0cb202fca5f80176f65a4cd855537a6619ccafe8b142c658b474abb780",
  "nonce_hex": "4ad1f207f0cb488820b986b0",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001163|2027-01-15T00:00:00Z|2044a2165e48313843ec5369d575d7bc4d0ee6fe35f6ecb5ca4886293f9c3d6b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001163 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
