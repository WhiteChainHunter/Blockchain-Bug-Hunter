# [BBH-2026-2-001171] S2 Medium — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001171` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `ef14495e2941f68d9ae12a9cc6ea241d8fea54e8a6ba55078a802e76461d5e1b` |
| **Plaintext Size** | `3999` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001171",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3999,
  "plaintext_sha256": "ef14495e2941f68d9ae12a9cc6ea241d8fea54e8a6ba55078a802e76461d5e1b",
  "salt_hex": "b81a3a9a002b8a0ecc0ab681e0e41f055d95ae1a81187fe79605d5e9237bad59",
  "nonce_hex": "54e865ceef68d2ce9133ef16",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001171|2027-01-15T00:00:00Z|ef14495e2941f68d9ae12a9cc6ea241d8fea54e8a6ba55078a802e76461d5e1b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001171 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
