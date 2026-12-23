# [BBH-2026-3-000411] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000411` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5659ab9088310110523f94dfbb71e09a11e42a6719fefd7bea7f22fb3992f87e` |
| **Plaintext Size** | `1131` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000411",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1131,
  "plaintext_sha256": "5659ab9088310110523f94dfbb71e09a11e42a6719fefd7bea7f22fb3992f87e",
  "salt_hex": "35ef31d85d30ec2700575ace6361315b9205f21ac94ec79a3f844583e046f0ce",
  "nonce_hex": "262648fb21fcd8e41288efa2",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000411|2027-01-07T00:00:00Z|5659ab9088310110523f94dfbb71e09a11e42a6719fefd7bea7f22fb3992f87e",
  "ciphertext_b64": "uD9yNiVyy75++BQquzkB5+xvWS5WIf3OvkuYPfn3gyNjGScxDVPVhEWUSK+aNdRiGyJ8qZFDtYyWgfYCg98luTLmU6TwrIL/lW8YOgOQSbkLjSI+364gAZ5nGgH07a94G9xCIDW+Ej+M5hEX+klfqWo+yS+J+bNFz40Uwiktvn9WlQciILTDIm2HBIvx2lOkP17qkV7ACixRfJ6NL1QwqIRL8g5Th6d6A+9pFPQs9ZBFI2OCKx4Ba5FzxmyItW9pSS3VVNvPHPcdj4KpkYrRfJXNZPuUMNfTWw83QTMtCE2XiuS5pijoNofbYbIkY72RAcoNgF61RYGDZ0vVgW+ici9PT53h+mYy3+EXynu36gek8LC/63UKSxoXwC4PSa70WtOAqP4xj97r92gUgIdzkffs+bmaJlrQPdVTKfndC3/Dyyd63h1zqGbxe8Oj3DHfX1LnBWBhX8QKV/nY7Ef+/9ovDRVII2z1al7LhiAFTGjea1OcTJQX1kQ17RJbjPgW/4lCjWmvtE6Oa8IAwPXUZs/FXnEBiQ0ZmvYIrr2Vu618e5UPLHuMsF6A0FbOY1nDONGhTOWnn/SQcuTQAueaC1eFES0McfYjBOaQa7/Bo+RVK7H+aecssvw5p4SOSkYMWapjnCCX/41mwVV42xHsI/UXVNA/Rxb4S5mcJ+ajYepbSR6WlqpVmqqiXDNQ8IeinlI726T0Kdnsr5ZSnKURIMfBV9GiD9XE3GGtMPSki7FvfzkzNgK68X+1H31DZJIcczmk27g3HgXdgVqL8Ii+fD3a4vd4S03sd4TpJO+vtoEqg2uwT8MNibQWqJN3fdhjq4DZ+htLSWprRSzLzCTSq9KPobM9rHLQWSCexlFnW9OSxRs9twyDa0bPMkjkrsMsRmNtwMc81G7oOEeVWcxYDzhPO2JUrjx7tDrCHaVrAhw84cjBR+J9v+nj3byGpZyz4X9krG6Umc2we1LAjppS+VZNECDnHlXaetiPADrK0u/luHG4KYdCeILDfufYZVuD+2XoI3vxhOXqrn99BY85HwCQiunNxuZg2ljhgxpqB4OCEqbYuhdNXidkbtZAiumTFeR+GzZ7+ZO+DgdO77lpdz2Sef3KeJZM9WpjurxporMRqYZZc6VKaExqcYDWIsZnCuCES/+c43mC35m+pyIhQFT0PqssVhgii49qT+op6Os+KJ7INH8nh1dp5tDbpUFZvHesRGkoSBeQhMgNvY/GjBGD8HSxGZbZ/UlPHWXqIZQgi6IREQyloeGuCEmN1gakH74a3LwilEqLPtDhueWD5lh0UcRkaBGTobCHKs5/XOftYoli/LylntCAQ5j/1V2XmGbbehirq3rnqrDk1B+L2vwKyQwEvx7pjtBA7NCOYREf0UrZgrU0pbkL2mYf7VWTHz914GBXvVAq49TTFDxzSc2RZwQuyohsS3oMtLsygiPAkZlmedeMm3uGWI/5E2FJkdSRRoKXjGm6Q9yAkDaf8+L+g4R17bAeeFQCUfgsgOOF5P9SZW6z+chWuw=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000411 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
