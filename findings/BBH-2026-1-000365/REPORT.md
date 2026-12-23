# [BBH-2026-1-000365] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000365` |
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
| **Plaintext Commitment (`SHA-256`)** | `b69a795c60c3e314c81f06bc99b37508351cd18ebd5eb48cbe7d37119dda1017` |
| **Plaintext Size** | `1637` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000365",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1637,
  "plaintext_sha256": "b69a795c60c3e314c81f06bc99b37508351cd18ebd5eb48cbe7d37119dda1017",
  "salt_hex": "ab04f9ac881c7796f9ba4626cba662060119c86e0187550ddfc646563923fb90",
  "nonce_hex": "79a7f9228e848ebd1d037b1e",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000365|2027-06-23T00:00:00Z|b69a795c60c3e314c81f06bc99b37508351cd18ebd5eb48cbe7d37119dda1017",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000365 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
