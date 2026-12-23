# [BBH-2026-0-000348] S0 Critical — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000348` |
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
| **Plaintext Commitment (`SHA-256`)** | `dba97ce24fa60d00b1a9456a6ce76facf4456f41ca8d783c43651f59745d553a` |
| **Plaintext Size** | `2241` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000348",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2241,
  "plaintext_sha256": "dba97ce24fa60d00b1a9456a6ce76facf4456f41ca8d783c43651f59745d553a",
  "salt_hex": "7937fe5277f7e8883d70cc20e27f682fe2009a6d4b6151cd63b5ef496991e554",
  "nonce_hex": "d3d6358cd8621caebe7eba11",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000348|2027-06-23T00:00:00Z|dba97ce24fa60d00b1a9456a6ce76facf4456f41ca8d783c43651f59745d553a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000348 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
