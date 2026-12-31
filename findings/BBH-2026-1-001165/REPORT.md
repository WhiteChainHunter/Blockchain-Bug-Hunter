# [BBH-2026-1-001165] S1 High — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001165` |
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
| **Plaintext Commitment (`SHA-256`)** | `eab370158fe94c024e974d95f66bbb4a87c633ec53e5643bee1528b0445f714d` |
| **Plaintext Size** | `4187` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001165",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4187,
  "plaintext_sha256": "eab370158fe94c024e974d95f66bbb4a87c633ec53e5643bee1528b0445f714d",
  "salt_hex": "e424cece268472e9046289a48623fc2995b6b5adf555325000c66b0955254200",
  "nonce_hex": "3dc1127a6372916b1dc6f93d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001165|2027-01-15T00:00:00Z|eab370158fe94c024e974d95f66bbb4a87c633ec53e5643bee1528b0445f714d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001165 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
