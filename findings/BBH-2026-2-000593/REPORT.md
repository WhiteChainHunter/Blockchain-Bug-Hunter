# [BBH-2026-2-000593] S2 Medium — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000593` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `892f72bfa23e3b606b2a6097e932a22a8a05b54a441d33cf7fbc65ea17cbb603` |
| **Plaintext Size** | `3287` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000593",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3287,
  "plaintext_sha256": "892f72bfa23e3b606b2a6097e932a22a8a05b54a441d33cf7fbc65ea17cbb603",
  "salt_hex": "1322a20bb0cb231cfffac56157db8d19e0afa5aa822457135a8a14a4f1cc04bc",
  "nonce_hex": "22ed05b25149e4e049446442",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000593|2027-06-23T00:00:00Z|892f72bfa23e3b606b2a6097e932a22a8a05b54a441d33cf7fbc65ea17cbb603",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000593 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
