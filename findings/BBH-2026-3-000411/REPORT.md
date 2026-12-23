# [BBH-2026-3-000411] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000411` |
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
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1131,
  "plaintext_sha256": "5659ab9088310110523f94dfbb71e09a11e42a6719fefd7bea7f22fb3992f87e",
  "salt_hex": "65e2f1e442dbb2114f13cf531a277fc1ae022c2d0cb6cf6c7eb457a677378fd8",
  "nonce_hex": "30b14fa7ef5b95c6e6d3bf3a",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000411|2027-06-23T00:00:00Z|5659ab9088310110523f94dfbb71e09a11e42a6719fefd7bea7f22fb3992f87e",
  "ciphertext_b64": "A/7DeDrH+b+jLNP4b+G4TftqbjheBbvett27+CM59qXVCuO7dqVcPk/2NWVleGEPbh3lzpvbf7ZwFCRNfG2pGr2bWP8KbO5Ego3AGWe4PFmqpCHa18+31qtj0i0H+cfox+JajOauT9ZXA0KsL7sfsMWaChNNIj49OrnvYZtICGjqlzuTpic7tbWl8YdmZvclI7yb7/sLwHXEufJgzgG1NLTjRZdSu1AksWNbuTQtRVMoPr4DeRWMMEkxzWu8u7b5ZB82okJ6JI9hS64u8flZW4Jh7JFPKcJjFFyM+zdpXeeoBZnhcs+e8c8uAcA5Ks9UEIykLRDlW/ho+4T818uS6tRd0psOeynGaBBn9jYKqd3AgQ5os6gSRHDUSAOgnPWTRauT2lot+x8l7D1F2Xa3gVYXX4a7ggO2Rpbh+HwdT8eNJzyJCNZGL223dps6vnDsvjUTbtChRnrW/NLTyVe9VeLnTLq5xUR5wamtAG+G9bIMPI/NH3V7WoCyYgv4eGoYZE3g7a/+w2S6pW+mI+i3w2ONcMDUdJj5aLIW70a2i/eQTnJzZLp6CqW+m2B4hbYMUTk5KOJI7xihA83Il3sOkYCzbxmrs6AjmdvsyaYMqkRsh0wTP5KcE8cpXPgRmp0kA9kSVFIWpVYtP4mvLKhYbyJ39nmUkgeyf3NgUeUJlQ1G9AJldDE6iwQjDXcEwRRwW/3HMirvDs7wlvD5UD4uzv2exCcBcsHrOYLftiORrc0eQoi87dAN/7kGsSiiaa3CPWwkCAtTwWdBLT+ZC1wEHx7H/H+UytEeXYtEe6RUUSE0f0NzerVvVlef4LHN3gVdKk/falxoffJO6BFYv16RB53Dnp+MsekVJJNRQIj3024F9O2Z44LTGVSjN9ew+aB2nfkyNhTfO1fUhWc5UAjQRFlnTZpgPBPBT1C78hm7FzViWM4nmJ2L8eWkSAxXQUa0pQg3otyA35Ru8mC5tFuEFRa7mknIk0zkfjyuu8DVFMLJE7VEVocTqjpGdonO5Cj0Awm5oVQZ2xvbrilHRt+mbXwj+cEWlyYgeSR+nnRouDHXK8wE2tWTjNIMVx7T9EfdzOWFuiNDaMl4FJ/hgQnc2aPWMLi/0Uv+dFKY5Rd4g2iNUIN0JMVKWCPkNxYo0aHFU39b2LGQ8SRuaqsPzjr2Vld3YImyUh0NhDhwxyu1pnjagQnJxKrs81cTAZ4bovyukfmkJWcZOdywy6ISjQWsGY0xNPw9XYR3O5dYMwvoKSH5VUmbTma4GyyI1u1C8d/n0d51drETPcAmn5HnYw/flPP/JV2ZIqnE2QYm/j4vvGZMxv+044MapFOJXKRu4iFYJ1OB0cgK3RRxIINaQS7vsCAOMQjPo/COEN1nSjDeeYNGcsbcGvTVbtL66y9qiNSFrnETjG9N30xsQHO60j26RKi3epT2lPpbwkHJ7qIBbkecxoSkeyoAb/+93S3btkzZDMwO07+EOQw5DCE/+eREn2paOcUxFk6XcyTg1CxQ0TU/M3hpKzWQIwocsw=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000411 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
