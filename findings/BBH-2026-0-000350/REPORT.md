# [BBH-2026-0-000350] S0 Critical — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000350` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `393fc9e01491ebf239d09ba9b4fa71c7dfdb69a403ce30d58b358e195aa1a570` |
| **Plaintext Size** | `1814` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000350",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1814,
  "plaintext_sha256": "393fc9e01491ebf239d09ba9b4fa71c7dfdb69a403ce30d58b358e195aa1a570",
  "salt_hex": "f582059e30f82a3797271a433e05326cc9114d0b5521260bb7f878d8990eeed5",
  "nonce_hex": "c77261257825e4b6587af788",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000350|2027-06-23T00:00:00Z|393fc9e01491ebf239d09ba9b4fa71c7dfdb69a403ce30d58b358e195aa1a570",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000350 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
