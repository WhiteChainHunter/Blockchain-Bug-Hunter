# [BBH-2026-1-001169] S1 High — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001169` |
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
| **Plaintext Commitment (`SHA-256`)** | `935d3cd9ad7a3b9793fe26b88402c0d697cdff83174643d4d714e02b05ee898e` |
| **Plaintext Size** | `3112` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001169",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3112,
  "plaintext_sha256": "935d3cd9ad7a3b9793fe26b88402c0d697cdff83174643d4d714e02b05ee898e",
  "salt_hex": "2480a17c893082d7c6f51572d8329e1ff5dbf88411dc48ed0d83121ffaeaedf7",
  "nonce_hex": "85a175c031f9ef8b84c1a3c3",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001169|2027-01-15T00:00:00Z|935d3cd9ad7a3b9793fe26b88402c0d697cdff83174643d4d714e02b05ee898e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001169 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
