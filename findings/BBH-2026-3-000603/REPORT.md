# [BBH-2026-3-000603] S3 Low — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000603` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `d5d145df4ad0dcbb5ac6f310a8cb8ec01144e556942f508083d0ccc9d826da14` |
| **Plaintext Size** | `2060` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000603",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2060,
  "plaintext_sha256": "d5d145df4ad0dcbb5ac6f310a8cb8ec01144e556942f508083d0ccc9d826da14",
  "salt_hex": "650285a2f4ddac5c55c83e6f44953e203f7ec0371ddcebee31fa944f1d89ca72",
  "nonce_hex": "ca8ff969142ad775b2c18ac7",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000603|2027-06-23T00:00:00Z|d5d145df4ad0dcbb5ac6f310a8cb8ec01144e556942f508083d0ccc9d826da14",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000603 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
