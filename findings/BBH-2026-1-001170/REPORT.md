# [BBH-2026-1-001170] S1 High — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001170` |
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
| **Plaintext Commitment (`SHA-256`)** | `f5bc179f894f8e19249016e6df991841bab6b9bfb4a6524a27c87ce19e2976cb` |
| **Plaintext Size** | `4267` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001170",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4267,
  "plaintext_sha256": "f5bc179f894f8e19249016e6df991841bab6b9bfb4a6524a27c87ce19e2976cb",
  "salt_hex": "e1dbff0387634efa97027aec24b2dba5bbf1ecd4828f66b97dd2926112f5edf9",
  "nonce_hex": "eeeb08271553a65572e67b63",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001170|2027-01-15T00:00:00Z|f5bc179f894f8e19249016e6df991841bab6b9bfb4a6524a27c87ce19e2976cb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001170 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
