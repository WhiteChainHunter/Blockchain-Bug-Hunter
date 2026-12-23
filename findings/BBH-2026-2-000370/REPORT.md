# [BBH-2026-2-000370] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000370` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `9b2e9a322835bda4e360e0c48dbda699fff17edc4f085fff3e917c62b4d161cf` |
| **Plaintext Size** | `1199` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000370",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1199,
  "plaintext_sha256": "9b2e9a322835bda4e360e0c48dbda699fff17edc4f085fff3e917c62b4d161cf",
  "salt_hex": "6a9a952eb4149f62facf89d0c0fa796a15cde75fb446bf262613664b165c0232",
  "nonce_hex": "a405d97cf08ac74b0cf80fe3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000370|2027-06-23T00:00:00Z|9b2e9a322835bda4e360e0c48dbda699fff17edc4f085fff3e917c62b4d161cf",
  "ciphertext_b64": "05KQ5zo9ZT3CihouCdRdaFyKxtTBWITVix/B42Udho7SVEfqrUmAzQUTTSmOXhjsP7jZIuhyuaGb6/FGt/qUtom9jfP4q6+IJnbdHOfwp1n8H4qzeMwTdVlJTETXXZc8+7v6l2aXf5c4koUDQyImchsCnuRn9abDaaN/Ub+nyMdB8u7k9KhgIMIGzCOkZDk/74pxhrt9KbLU+NCOe2xN+uhM9IGravp5rv6ZgU7sOrFTaemcSsbgu+glLtfiLEQOak3WuAAadKSM7oxgDefN6PtYQc5G0uVUP54sax/IHeKxogXdaGUYI2G76kn/25d1dPr7IgY6GNTzdlespUpcKfziHAOwppXXX5ULUkIEOKVLse0NjjydAnwEiVhkiIWDGWavZAtQvN30ECZWUR4lo6mfRIur84YIhGjzBD6EVQtU/X7QqJLdK4sCOljew5iHT4GQnNLHrhma5XFnfB2Vad36/83RWJDkpTo3ryUuUCBpw+nhW6sDDckjzf7PpaMeCcs2uk4j1GyeVAcWZmTvQH3RuGvaG/kOlxsoi/VLn3JZDM8sbaZFgZ6RJ3btB9lj6zuFh33x7lUHgQ1IWORcxNHgFV4eV4HkYCkBogCGYkG1B3YWkFuoomiliEQnSXdLt3E2G3gBbVDz8vnPIyv3a/zo9eHGibaXUoXKjpMzHQEY7XjA7AZSX5EC+c7GRc2T0LgFoy3RyKBeYJIIRJjbbiH8SdSQG0tlnH45QuErKDg8tskC2UFsG7Em7cu78DrGRbWah7MGwN9CvFWwVbdUkmMRa12IvdUxQVfr05lTVpbMYBVvUMM854LO4SythyFAMQ9+5nBJmkETYYkumHKAO+E55LG31ytNzdwvWjNKAKc/bcVnMuF/7jLofeSJbxEkPH/CwrRTfTIUxXJQINt2IV1sUE2Lv1aacmSFYjGZBMUWbqz5vLg/IVsMatOedanqf2kOPmJ/hOe7Z8aJo5LEwBtrxzz9aqVlzP3FoTZe/QDt6CbF/OT8WxLlcuiQNJmZm/5a0M5PTDCs4UgyWCN79fSq9f/pf33TKN4feqmTWQ6IIEqDeGLS9sc5LkS5a629xKJvpl1uXEeMcygEMcIZmULN2FRuugaojEWd/+uDGKCJjlRKAM/JCywguB5197uEFYVZf4FNRa2BBj3n9vzBmEQatcqAFxV0ZWy9opaZCRXTHZAxH2QXuPV9+nD7N4bVaFV5GLkVm/JkvEbcKerdo9JI58JwZV43yZWkdyHsLe4ObHsroyRWcgHa+QAHPZgG8F4J2qYn9paJ1o5nOowxVdtpL/WxJh/kAXGT7syh5A8CdDZ0LwtSeQ9wujN6Oj4rKr3JoD4HyS6lnaMaAdWJCQjqZXA/LeC+9gyrRGGbPbhYLDVOBBdQdrTrHaLfDDn+WMD7ncOHqZTTKMh/NE/ZEyAF2hyZn9rh5fYpRf1SukqiMDC8hdvCwlyuT/UA48AuO7ebYT51J+wI3+bUZH90goAx79Pss04OCd4YQG5qDNffT2+AKPE3DH0CDhsUqpYkSxsqMO2VUY88DXjUJmUkZMRbvIeObrzuOG26gvo4/vL46T5f79YsRdFDDE4kjetkA+ltKQTX8aj8T4aDCB9K"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000370 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
