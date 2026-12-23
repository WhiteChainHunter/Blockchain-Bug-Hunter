# [BBH-2026-3-000406] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000406` |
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
| **Plaintext Commitment (`SHA-256`)** | `0d24e3cf2e866fdaec0053f491f04c093992b488508a463b744d492699f619cf` |
| **Plaintext Size** | `1190` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000406",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1190,
  "plaintext_sha256": "0d24e3cf2e866fdaec0053f491f04c093992b488508a463b744d492699f619cf",
  "salt_hex": "e6d50df37f1f930b9c0d76ade2f1e1d21d32ef22ff4d77a5bca172f7ecef72c2",
  "nonce_hex": "f9de175f88bab57302629b0a",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000406|2027-06-23T00:00:00Z|0d24e3cf2e866fdaec0053f491f04c093992b488508a463b744d492699f619cf",
  "ciphertext_b64": "pOsRkCx7Y4+I54LLTGQ3LxnOHN1i95+lWataqcs/ZtbXO4a7ccFMT2XCX6t1olTtNuFGb0dcAl+cQ7fzo5ydVVpZjRTG/23+TASGNQHM0GUHEPXobbYl26frWZeicrQezY3XAAVpRHjkiZ3KmxNQzOCrkZXtnCrMM3fftEmEXLN/Xh/9iFmFriNxg3CyMTkOJlY51+BaLoGtve0may4/vz9ZyDI7SFD6ptoYey8dAdXDClamW+TZpKGQvXUVvNpKom83NFBpqxDheAMZtxYiG2IoAMjQbZuErXJKehtQc4dlmbElQ6XyxRMARz2hoyOKJZltInuYeo6AA96R5v46/sx6r2kuXdA5ZpAWo2HVtRCgNEvMTLoFPE1OURPvQWy5PXVJAhuHE4KhKwI/cgfx2/Xry+2FTS132f/1XYyolNAXtIrI7lRO0oXt3g4mGR4Ssrug+H3aLT3lhB0bGOj0TTtGQSTx3FhUk9xKjSl28ZLjG28aDglu9Dap4j7+YOQS++ZeYvU9e08fRU5zIr+SPsYequS6hpuNsNk7ud3SyPkKgFgJOb2u642XKpVLK76dbv5mHiZeLnZKefoCqFXAsLYbX1luBNzZxIRHSa4fsinlR17wstHR8L+DZtXwKWVSRjkO60MN4uB1g4lPzB1X82PcubJYZLd7XQftnlYtr5Y09QL6+nDdSDrTIxAy3ApFACLEs7crj8F8CUAqd1Z2+fFSGONYmn7fyD+qQSOMuoIu/GlMxQzGd9O0yndo3cg9J51zWjNmGKU/lUp3jLhper+E7kMi2Bj+gNoWXoWHBcwKCC2G7K//FmTVRYv8F1VxdIZu08hUe08wJ5QLi3EHtnCq3VGWl+GQqLn0Ty5DbQo+So2CdEchq1hy90ZQZGluZfeXG3DwoMvru8kYjS9O3Fof0BDf399189JNQPkqwdI4kfLkmZO8MszkdseuRN6seH1+5yD+t4P+uhfY2JMpFCIcF+gclcXO+DHZBpv9os2tGXhpxMnjaO5KCxoFXcO8jvRsplcXoMKXlQXXeWEHf77SPcZGEE1YRSndUhBnNfapejiST+Kfv9zUW/TeHsdl4syLUgMsfOpzgxi90cPUbIXs7swxoAO+XnaZjvwWejgUynBqDH9SYLK7V//ANXrJsjEx5HyAL1fxLy1z+xRYc+gAHmu7wnSq9ySEu8Tbny7Uf4CfGJag6toyQhESRTa0QkGbRJjDKcPCax1WWp7CUUDR7N3+C6dkbA6R2VVh4p6/C2TRTF2YTOiFV26qD7ojfhKFhF9mNzmWo+QxtRc51M6XYyHVft37DkGTpOMffgK77n1la+oPVjlEUCRpxtHQRL8VNeIMkk85KTKtVY/NxFEtwCAjr4hE0yuRZgVrB4vqdhjU0MbNXSgUrXqkNPCqVG5PI6m+KMOkBfFTdmkMZqGZRtTfd9kZSMPaypyW0CFYT91aYXlgazCqDlqMeqZGvSl1+Gl5FePWL8AZXwaTPxKP4y8qW+TYfMORQfDsgqftfEccbiAeozb9kX6xIgJKytPqcNdZVEW+Df15gjo77Mdj4oYWFG5fhurYPhoBAJRvhFpD7vF5geCiTRVDIMvYl8abx0d6"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000406 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
