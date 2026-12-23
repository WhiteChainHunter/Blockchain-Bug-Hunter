# [BBH-2026-3-000410] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000410` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `699361c9dab4fe007a3c0e73ddc8a4186be3de6405d40ebe486223142e06538a` |
| **Plaintext Size** | `1064` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000410",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1064,
  "plaintext_sha256": "699361c9dab4fe007a3c0e73ddc8a4186be3de6405d40ebe486223142e06538a",
  "salt_hex": "1d658e10a8269cdde58a4aabef81d0725ccbfd84a4efd5422b07ff2d641cc960",
  "nonce_hex": "4d69e2ad1ab99f65b6a0ef2c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000410|2027-06-23T00:00:00Z|699361c9dab4fe007a3c0e73ddc8a4186be3de6405d40ebe486223142e06538a",
  "ciphertext_b64": "eo4QfezBO2l4255Jj5SImIvOa7AC6GbkxpzJkqQUcyqRV2L1yprZAv+B86jWq1tkyzL31nRzgbyeJktVR+oVnTV8MyuUAwEEKRFBYgfNqLNsUbXAJYHXZhNaeuoxbWmITo5m/S4yoT8VuDnk8m+w48CbLfLfQGsP1eLhiCEjYz2mm9rQ0ObJaD1wWgTaUlaTeKr+HzPn8Lv0LoMu7tXtwkHvtYr/fQrCFz8uECbnjZqeqs85pI7iubI6K6LlpY0s0bViBgZDZJXfUYVSdrOvQIygv8anmE3nvUwZ1iO0bX6OmIoxHOF5yle4Cj7Xc3kEc+IM96j5SMO6C3gqZyhQ4g9B4DIi+l6oTZ2N9dstCZO9I4lP4xcInfv0ZmmWkvLMnTyd6A8+YNt/hM7ME5sg7FrlcGcBYhZoEW4bHmMIG/qkzcCcDhGl4nNoi15VloCYN+0nhHb60JGffbc+sf/IoKH02otfkexLXkUg7VdJ3a8znC1ZGOFqBe6dNCZ52Ih3Tn8NmAS0YD2UGqNx/INmtfrZXquNb91mjncMy+T4Xc95D0AhK1UyS29JfJpsUWGMSJdcSsNUn3hxN7o9BoI7jvGFRzR3RBf8lOaPO84JCALOWj2VoeiOs3GJARVMqqmrAzqFb8vLWfvfgfbn1sJjzABNjjGYVT0h0ZZzvo+K62OfBS6X7kqpAnX0Hzbv5tl85Dux3vN5wejFCxr5OCjxg5SgqmDu5MjPzicbXSbB+t0ws3LyrsmSIzx/H9UbxChtDIxbLyiqUKFBimSWXOfiEAAtDAr3g0ZbwBTHv4jwSGir0mAJEP6skA+QddLt/e8x6JIaEFL1vsV2NBOyMPS1749npm/Sv12yGq76/diYt7B0ukQevYqKeZFdmXpb4m69mcncAny77BV8acgDHlzz7e7/lfEBp9vnANohrsh6py2yDtY5EPJ5ONyP4c4SB1gjvZXbSkQ+sfavgCRg9cFZ08hpLSdURd9AQmifmyzsv4O9JJnUNZ51kgOCvfCw5143+kScsj+BY2JZsEq4wHvnNfX9+hoBVUfyK/YSfpyCf+1lu0WKxWtMves+i06Rdmnw+XnJG1i8XeyiaKiZtttHyk0fHIEbwFg3FhURhplUbeS/lOzmmsFaDzt+U9r4qHP1achPT2bj+0gmsMQUBjXjYc8AGg0HV6zKKLA+2qFdCFdP0jISG5aK9IqyBW2cMvWL8GKKIfHekn1F81AySUDE/cDHTX1/JaocFwuW+oEEJxJ7e+nUq4DwH+iv8ioetXH5MUzOrkcYK8UnwuBEuMEw/WMCRgmyJvkekP07i4Di3RUu0q10qehedvkBpCm1Ycf5Dxno0bqCEENuHQm1QgbzId7bm90/qKD1ayvm4tsbvuVwjt8CQLWEJKudD7xn8mRKCsq7/beVCeEPgzc7kZUb6Y0jZ7UAlw8s"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000410 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
