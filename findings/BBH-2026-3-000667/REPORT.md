# [BBH-2026-3-000667] S3 Low — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000667` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ec26bf35eeb7546ad4c21cb8c46466ca81ae53fc9c4d5126bcffcf5f8a05f03d` |
| **Plaintext Size** | `1290` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000667",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1290,
  "plaintext_sha256": "ec26bf35eeb7546ad4c21cb8c46466ca81ae53fc9c4d5126bcffcf5f8a05f03d",
  "salt_hex": "4890c19aef8e58fc5126aa5861bac3bdb8eeb1980ace0ec484ec142c4c1f8306",
  "nonce_hex": "8068c8df39a7cd3c01da39b0",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000667|2027-06-23T00:00:00Z|ec26bf35eeb7546ad4c21cb8c46466ca81ae53fc9c4d5126bcffcf5f8a05f03d",
  "ciphertext_b64": "3DyLpeX/pd0dl69SulwNABHc1NtRtY6idB7y86ZDA1bvmrIb9xi2jcuGgfpJqqlcmpwm6vPwUdY0wJP/3K55jxMUzuOT9LLr/ZavruPw0UIislKU973Ab1251seqO+jTYmpW8Cdy94/sl5pYeexcLcHSdxmBDDKRXhK+pY71fQN7wDE2sVz/tkpsRUdnNzYmITj2sGM+N0h2XJp4Bd+gVnFDcIYeiJPRHh+G/JEVbD7agQcDUVJyOm6sIAmSIsN09R6UX/5XAEJDzxoYONJjRZnFGtU+D7sQwHGJUemOk7jcr6lL0LFs1XhEVRoLK05n3WLTmFgDHGJADEJ06mPC+KBc2CjwlJY9XJyqAQe/kP3h9iEcqJC6/263Z9WG7QkzIK2va7V2Fgcl/4YhgbZAXqBxsQcSMc23ocMFVpMzOCT0T926iVdIZaU+VM3FtsALamE+prrpYTAUYpMjPlOmEDwlwje6U8Nds76C/oUNTNKHCH9QVNPmH7nSsQu0dvWpi+c0aik/3MYIMxVucdWiYt1ToLq6XB7iKWHxOPZ3JjXMbdvHr/lR847SNEpQjdDzjWUZlWQPcuuVnKhTenbPCG7/TVHGvcaA6a0NqJW3hYQwU4SNGBoulxTOXQUL6vCoM+p43z7SkShteNIbu8RBdnDxzCFB7q+KNIFXPihkVoFl7vd3eaw+QPr8UzcHSvkHcZUV71C4kFrYLfTtVQlJx7oMtTFfmY9tHhg62eRtuKf2nDVi6KqyTAlSDAtTpww0Hg/zOJa4PnZ23vVVnCsswWjwD78FvxnEA/VNkxPCNZmDz0b/lUP+KLCEcTZTLdXeVh16v9TcnCFIpmNWfsZtPHa5XPn8qdE+w83lTohP6Q0AkIffFqdg+Oh3fU2eKOO6GqN/UXiQSONCJTS5dJBBTWe7LJk9m2+FVPCp/nfzBNXUH51gzCf6oE7aKoNRo4AToLXQzCLHJFp9X/5DK5+/GvXr9LrTrGVQgmkRuQ7btC8mNJBuNFwHXjOjvVtRKmKbb/TZij6GP/ri3cToHLT6nKvsK4WpXevipUgVODQRrcpOPFqEZmdNExZMBY89W42K42yISI8XuqoWjSx6Vi1lhqBqGCFuBjNZz544RxaiWsY6whwwBuRN2gLkJirWq5Zs5PpLZx41yNwDqMQKIX3w9nwwig8OwwS8r6VfA20lUkvwaFie6iNgT3dUZ72Jr3r57m+4VB2dboihFelpSwkmYk5jfEcVpYY0YPvBE6c7JCrr8rzaH40vc/Vz+dsFv4GEIt2EIvVvrbJHRD+44bEdQDdXsgpuYOMTr/scGAgcW6WvRYZhxwL2TJujRQRJon18rDECyR1PTdC3xHDDUaBT1vwpmhdMPWJBQTBh190nnqgy+clkZRL9MmiYdBTY3XQhtI7FEPIx8p2607U9KNxWDhnyGHI9pde38pVJUcwQOqvlgbb2MegtUezguxosErI6420sPB+nl+55+VZsjVMUFLDP6KW65hMUf66iaS3ug23mKtfov66ODnC0F4Ycsjw6a9t2lIwZyDs3+NbAJFNZ7AwqnDIrArTQ3ZYtkNIcQlFzv2VmiBWlxzJ+r96amCEsUn10GnxWQ7aysHvNCnl9Dgp3SOQHNmucQeodLMxFto54n2Bx1rDV356ZrSv0Ulbapbk9hZKNr7x5m9kbR3LFowGQpwVaRPUUZGCzmjm9ND9/ruVvNmUCB4SuBSFwDBHoLVHXbkNnUWpqZQ=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000667 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
