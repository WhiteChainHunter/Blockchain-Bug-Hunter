# [BBH-2026-1-001126] S1 High — Sealed (`TDC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tidecoin/tidecoin` (`main (AuxPoW/PQC)`, commit `e4d42b3791`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001126` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [tidecoin/tidecoin](https://github.com/tidecoin/tidecoin) |
| **Pinned Commit** | `e4d42b37913c7cfc89e507130724e90dff466328` (`main (AuxPoW/PQC)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:24Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TDC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8970c1e09cc468ff26e7b01a862ce16d1c8bd06dddb9a6c87898e2b30829f207` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `4f0057a8bafe81ca007e80497625735567a0e613b3949b6f756bf601817f7da8` |
| **Plaintext Size** | `3538` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001126",
  "key_id": "TDC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8970c1e09cc468ff26e7b01a862ce16d1c8bd06dddb9a6c87898e2b30829f207",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:24Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3538,
  "plaintext_sha256": "4f0057a8bafe81ca007e80497625735567a0e613b3949b6f756bf601817f7da8",
  "salt_hex": "2f8f2cb34fb752d5bddefeda484b98aeaa70b7358e5e8a7ae12f54c4e1152276",
  "nonce_hex": "0a5d626338d5289704922b98",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001126|2027-01-25T00:00:00Z|4f0057a8bafe81ca007e80497625735567a0e613b3949b6f756bf601817f7da8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001126 --key-hex <256-hex-char-TDC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TDC-2026 --key-hex <256-hex-char-TDC-2026-key> --write
```
