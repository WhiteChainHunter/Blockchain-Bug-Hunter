# [BBH-2026-0-001161] S0 Critical — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001161` |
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
| **Plaintext Commitment (`SHA-256`)** | `4f823d43317fb4aa06d3b4946d789b4cfb1a9f801d49d825957b3b17e2694e24` |
| **Plaintext Size** | `4505` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001161",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4505,
  "plaintext_sha256": "4f823d43317fb4aa06d3b4946d789b4cfb1a9f801d49d825957b3b17e2694e24",
  "salt_hex": "347cfdb4a5e3c10cffb3f322ef65075bb4e4f98f2e13024a572336f3f75d668c",
  "nonce_hex": "2a78e40f879b2636b37f98ce",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001161|2027-01-15T00:00:00Z|4f823d43317fb4aa06d3b4946d789b4cfb1a9f801d49d825957b3b17e2694e24",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001161 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
