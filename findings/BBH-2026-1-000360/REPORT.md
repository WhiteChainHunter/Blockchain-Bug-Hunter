# [BBH-2026-1-000360] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000360` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `df0ed52ff945a1f050ed4f4ad6547bd3ecf6b0fe57dafee45163bfa2c73bb83e` |
| **Plaintext Size** | `1621` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000360",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1621,
  "plaintext_sha256": "df0ed52ff945a1f050ed4f4ad6547bd3ecf6b0fe57dafee45163bfa2c73bb83e",
  "salt_hex": "adc02f572c17a4ac685b154ac6faa4fd7ba12d70aa9b48b9368ac66281ca9b38",
  "nonce_hex": "aa1a050bc8b2c2aea76f04cc",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000360|2027-06-23T00:00:00Z|df0ed52ff945a1f050ed4f4ad6547bd3ecf6b0fe57dafee45163bfa2c73bb83e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000360 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
