# [BBH-2026-1-000985] S1 High — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000985` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [nexa/nexa](https://gitlab.com/nexa/nexa) |
| **Pinned Commit** | `da0262d4297a7c10595e985b4e7c4f7ba0178f3e` (`dev (tailstorm-k40)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md channel (pending send) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEXA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ba0898fa0d1870acbd10cd1872543740e838205c5058c28bbe8cc39e0c4794c7` |
| **Plaintext Size** | `1385` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000985",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1385,
  "plaintext_sha256": "ba0898fa0d1870acbd10cd1872543740e838205c5058c28bbe8cc39e0c4794c7",
  "salt_hex": "ed6e67d94f9a3a58d38c63ecc6c5147ab3e2fb2d3a9284f48f12068f55531221",
  "nonce_hex": "f747847df9ba20a2d441c1ca",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000985|2027-01-24T00:00:00Z|ba0898fa0d1870acbd10cd1872543740e838205c5058c28bbe8cc39e0c4794c7",
  "ciphertext_b64": "sujEjdAO7qNL+7u9V/fdpeBbUYh0n7UKhcLV80ZmMS0te53zFV1XHSVH7PoCBUsjiuCagSPaE8lZKlpuEqf2/wvzi9iiZ3tbP1+oVsyfHNoSC84OmgUHEgJpbmdm06/6zNCh4WiKa4KY8tWBHIMpR9ekF3qISGzB58CIVYr4OiLjvw5449Ycg6OQn08wIpIwZMwHzNdsaSiNGtoV939ZIcNWJpZ4f3rPat76yxhlRc37SkCXMQlbNFoTMt0HiXpJa1Nj8JnkO1LvqML1kupZVql8mBoeSbeL/iNKMDQtCKkmXPdJF3MfgEEnutsNC5rNk24EMBranO1+bwMxZp6RMtMONf60kLlMKkIAO3sZyvtSdVvso149IeYgAL/0ZFOPeLrfeHQy/M1Bg4CiRADkpCQDlIPdruWpXnNBsj2shJ2Wt/EQ9d5+FblhQqk3j7PGkT2Ytyu2lzVcV//L1DnBhaAWcURdekbrBzDLcvThno7svgIZB3tW1z6/S8StL+lDSuoUsTFE1i9ZsQubRy+JS6fCw0akEf8TZecroZ+UtgT/c9xDOlo3uC5tsuXr6WiCFnErwQxJjS8gzhAnmD1rePOeBzlo+2OKSQEqcGC7uxHgs9Bm0HjBySOi+GUqXeGI3VcoVP4qa1KxGkqxQrplnduaamwUw9GZ4VGtjTEf8qITJ5dFliN5sPRr3upIioquB+YTlNFQVfBjxQ9swA8SHJgA0foJxhg4ddrFExxuHOOtWtAu9PvkUeVb1CaWCRb565iHVXes0rnhmGPJ2Nec5KMkbAwIsR0lcgDy3Ad6kDQZspiCXgihJQ26MvYqIHGt+nvhmH53HkV/koxUs61Nu1GdHBl+tcYIGkYDH4dUUz6owRGB9h0uYcU4wVkYA5nHWlqc0zHWKxGZRKEeqHAmahEag11flByb+hm1qhy5cuqTAH6+3XgL/vBYXljyV3nR13wyN/Q8DhIr/mnv/c/uuGTi6aZ+8BobPEvVFiLVS8XgNCgXmL+t783qFfmz1BdUMEVs818/fGDwiyXEw7x4AWDCKEFMdWXLqwo6Ns7trADbYxYUFJJlxHTHwlbJ5g+4nyFJS2LGM5JaY+zVNjo7OuwSIwM81hhu1FAHu+h9iFMb21rel5ANYO6MDdOZI8gEMrqb0/8UbVNIWLRvpRdnRjgB2y37NiUy+C/n+qAbWs7YIPXpOHjFq5nLk65BgvbVYdn0IJ/YSOSa2K8yQCmhLHcVayUxjyhMICIceYhMAuPsFXStvUjnz9ntkI9UOVmh0Ol3vLmtVACGTT2/P1u8LL+zXRe6dh44CZDuqg5RjgI4mnktc85fEnw9BM2lUHWFf6jA/mMQr5waTUEwcq5JV7DSwYRd40taC78ije0J/wrENEej2RBk2Z49hiOZ3jbkOGRLBZ66/8QI9ciD1Mo8i9hWo2FpNtt70KT6p9Lkzx89EAEnaVqlE4sPut7kaFDmEfY3Mj2n8EWxbgw/bHskBVLzuFw+PE/RKCcmuwtg7CAytfF+XiPULJvowrVXYzG7TnzZSNnMeMnsdtg8bEa4KB4vtpZ4PWxkdek4uinaDTd7YNncVMmYT/H7qYdxGtYBW0fxrWyDr3PRmX9tlAp+Hk8ZFOnCBK8872FFTHLI5xai50+zKa6xAY795HfP+wZ/R4NQBN0R7IGw8J4L/k2etdI/bPp7AMxJoeZcZXUKJSlf65CaD09UEbmg1YeumXlp8+hzRRxBt2E2XkyoQJGJlmOJEcxshUZbqyI0s0GbG5VqcNQrmZpwGYNCU0KjqGq7A7BMMDU3MVgoEZYfQgSqSQaWbkuD0X1Maw7/wPfWvLb/7oZmEVvJjFHKA4t3L/fSDW1Jk6QETyfz"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000985 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
