# [BBH-2026-1-001166] S1 High — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001166` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `ef861e2b168d850fa375d4e29f42aac40dd790a8b1788a65f8c3ac9cccecb346` |
| **Plaintext Size** | `3757` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001166",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3757,
  "plaintext_sha256": "ef861e2b168d850fa375d4e29f42aac40dd790a8b1788a65f8c3ac9cccecb346",
  "salt_hex": "b1089ae32bfc852d8a2f64dcdce0c9d8ad2c87e4e35966f6ca8d0d2d4717f141",
  "nonce_hex": "ac2704ea5f7a41511e825cf1",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001166|2027-01-15T00:00:00Z|ef861e2b168d850fa375d4e29f42aac40dd790a8b1788a65f8c3ac9cccecb346",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001166 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
