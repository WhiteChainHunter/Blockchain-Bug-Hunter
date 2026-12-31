# [BBH-2026-0-001160] S0 Critical — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001160` |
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
| **Plaintext Commitment (`SHA-256`)** | `93978fd60f902b18aa66b858c219370ba6c137c43d0cc6cfabb801f5c23289f5` |
| **Plaintext Size** | `5162` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001160",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 5162,
  "plaintext_sha256": "93978fd60f902b18aa66b858c219370ba6c137c43d0cc6cfabb801f5c23289f5",
  "salt_hex": "e040870909fbcc89be575755bcd84f2d3b5961cd1bb85c14e9318533426906ce",
  "nonce_hex": "593aed583981ab7f60ed1051",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001160|2027-01-15T00:00:00Z|93978fd60f902b18aa66b858c219370ba6c137c43d0cc6cfabb801f5c23289f5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001160 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
