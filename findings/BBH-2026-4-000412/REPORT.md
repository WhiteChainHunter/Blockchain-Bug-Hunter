# [BBH-2026-4-000412] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000412` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `6b8f41e995aa3a110f938d4dce92a5e9e50fe2078f0c846f5386aa2a181094c9` |
| **Plaintext Size** | `1054` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000412",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1054,
  "plaintext_sha256": "6b8f41e995aa3a110f938d4dce92a5e9e50fe2078f0c846f5386aa2a181094c9",
  "salt_hex": "2456d715e832d3c385a0d7892af6867919f3dae7812337a2ae710aa569530b9c",
  "nonce_hex": "1fc5b0ee5672e980a1a44ab5",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000412|2027-01-07T00:00:00Z|6b8f41e995aa3a110f938d4dce92a5e9e50fe2078f0c846f5386aa2a181094c9",
  "ciphertext_b64": "Eo/RXnx4QMxSECADtRkcKkquZiFPlC4+5Pl7BGb/9s+7b2lijQozwOnxfsfsr7dXMtm7BDBh+0uP2YIMQkmrtnU6SQyz8CkK2j7pMcO0OFXhIjKchhbHR0Chp3TOv8tpxwM5bDG7AzJ0doXR+wCjoYX8CkwnMmvGJswxLmc+DAta7kY+jFO2shhGBJiCjJzvWdCEIg/Z1Tgmek2uOIOEfTsY6/7+VVMfGoM+xf8xlYT2orhltAdLw2QlBxPEi7EnK5GOP7WvlFcKF/BQKjXrEGQprp00hi7RlFBgPwadDSJONGU3EFr36hHlBGzyVs6mBvS98uqSRsisouKHZp6cuZCWgdkypNL2BKP8d3tghJrgkUBaacESr1XclYQEEXj3oJn0HjybZ6vHltiucr1dzOSsw6wyLGQGgVpSrltI6GDC7AzPyd8CvqQwetj7yyev217JxvN1YvqMsBtiL20DBveKztm85s/oPGYwPkfVrbPpo7AYY1Vz939acq+wYmcWcRilT5Yi/N5f/3oeaZdmmgvRtqSw9NtGuBPlmrlDR42U+/p4zwCr38zbfv7Zv80IyCpqd7yborTPyhsmDYRXEFsIuvzxmCufZvn1dJYhG2BOxod/6coRF2ajIVF5GTBRHheoqMsj3ejhMx/Csz2suCMJlfBhFJg4UhRn01GyNVYMx6NaQuhC6SSabn/gDbh/h8tHODjTf+YMBbLtW5StDmKqWYOZiluEsYCwsc8CqqM5AneJFj1xbCjEE8JTHviOypPXnGqOUSQ1S+KSbhP6OhvF1zeJh/9yYHeq6VjkMRWiHzQkXi7EtARWm2UezmcN/QkFs0o3qQZQ4L2dxQP68DjCxPykU3zn1bTuVPhFMBrQYl+b+3J+31SM4Xo5bMNonFqhWFhgvjM/IFm2WG1IE0vduY4ONXXDEir41la/1xF//0eQIf4JsHzg16Hje9esS71Hnp7lV4mQkLdiphA6z+/+1cOkM/NYnta/ibpMar38kV9UkCHWiwHq/0id4NcvvZLYij2ile0T8ISG0jnlOZs4enuR7x4+pYXDN/KYh8Qfml+hg/e9vkm+56y20f7qfHfKzpuu//NF1emJwNX9o3//SO7VKIywq9T71trOdKX9/RKileyFy5ItL6r7XmyeT7O0BYWu6KeycTc36lidOjeWpYRE83OLH9n0Mte6uL7YOhWcXEY3HegJw59784FRVtZbnqObJirLhU2L+OqC719fxNiP5HOyRn3+YpWHRNKK4/F9KbQoNvtZcW5YpqwuN38+jVzkKKAi7ddX77qK6dt5WGOFz44gR4pkYjlE88yEdclC2WlqqVVO5yz3gJsZyDV98P3nuMy9grmi6w+ePeUoep26CIwaYU0Tz/BGvhQ8hD3PHE15O7DIAW9rpYCckJ4gLylqqV/vh6GTPgo="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000412 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
