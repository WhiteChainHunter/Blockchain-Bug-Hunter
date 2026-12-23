# [BBH-2026-2-000595] S2 Medium — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000595` |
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
| **Plaintext Commitment (`SHA-256`)** | `36182c74845304f143a5f7f86100a9f4fb17cac6e367c3b5efec22f2300a42c7` |
| **Plaintext Size** | `2927` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000595",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2927,
  "plaintext_sha256": "36182c74845304f143a5f7f86100a9f4fb17cac6e367c3b5efec22f2300a42c7",
  "salt_hex": "f88094f2fbf392e6ba34a2c549e85e4fe7d21084dd9f0d77ec65866d4d11e934",
  "nonce_hex": "6cf2eb53f6324112d9bbfeff",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000595|2027-06-23T00:00:00Z|36182c74845304f143a5f7f86100a9f4fb17cac6e367c3b5efec22f2300a42c7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000595 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
