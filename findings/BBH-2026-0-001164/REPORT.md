# [BBH-2026-0-001164] S0 Critical — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001164` |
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
| **Plaintext Commitment (`SHA-256`)** | `f83f077a360c3b84f8f07fe556529d4f5d1d35bd11d4f524933756d114b0b3af` |
| **Plaintext Size** | `4167` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001164",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4167,
  "plaintext_sha256": "f83f077a360c3b84f8f07fe556529d4f5d1d35bd11d4f524933756d114b0b3af",
  "salt_hex": "b09cc1ac17090820cc2513136abe51c2239d477f6e8baea9487b311701dcf113",
  "nonce_hex": "3f09982be918cd617f48d8ba",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001164|2027-01-15T00:00:00Z|f83f077a360c3b84f8f07fe556529d4f5d1d35bd11d4f524933756d114b0b3af",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001164 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
