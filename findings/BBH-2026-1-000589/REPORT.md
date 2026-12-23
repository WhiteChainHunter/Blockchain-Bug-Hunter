# [BBH-2026-1-000589] S1 High — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000589` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [sei-protocol/sei-chain](https://github.com/sei-protocol/sei-chain) |
| **Pinned Commit** | `ffdd5766e480d13aaf436ea5353cd756c8dec49a` (`v6.8.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SEI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `a21c987e44e3856dfc0432fa9e68afc8a1c559568bc32beee4eddb63b3e9a87c` |
| **Plaintext Size** | `4140` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000589",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4140,
  "plaintext_sha256": "a21c987e44e3856dfc0432fa9e68afc8a1c559568bc32beee4eddb63b3e9a87c",
  "salt_hex": "a46fbc9a73b22777118fddf300c31591002f67eac5c02822842d74be205e77d0",
  "nonce_hex": "2e5b62278b41cc03f92de68a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000589|2027-06-23T00:00:00Z|a21c987e44e3856dfc0432fa9e68afc8a1c559568bc32beee4eddb63b3e9a87c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000589 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
