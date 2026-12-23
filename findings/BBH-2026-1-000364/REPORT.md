# [BBH-2026-1-000364] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000364` |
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
| **Plaintext Commitment (`SHA-256`)** | `0394880e403f6a4dc5922c76ae177bc02e8fba30f45260d1aef2f1571d4ccecd` |
| **Plaintext Size** | `1563` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000364",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1563,
  "plaintext_sha256": "0394880e403f6a4dc5922c76ae177bc02e8fba30f45260d1aef2f1571d4ccecd",
  "salt_hex": "21acce672cf7752806e5519c6bda494018449c46481070a92a48ef3857cfcced",
  "nonce_hex": "bcb6f73beabf7390a5a3992c",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000364|2027-06-23T00:00:00Z|0394880e403f6a4dc5922c76ae177bc02e8fba30f45260d1aef2f1571d4ccecd",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000364 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
