# [BBH-2026-3-000405] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000405` |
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
| **Plaintext Commitment (`SHA-256`)** | `8807e1cadebc2756be24228b06c910fbf8d5000d8cfcdf904aba3a610237033a` |
| **Plaintext Size** | `1227` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000405",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1227,
  "plaintext_sha256": "8807e1cadebc2756be24228b06c910fbf8d5000d8cfcdf904aba3a610237033a",
  "salt_hex": "852e01578d00e8721423eb475c273cf0c92034d231b5ae9b42ce7c92985c11d6",
  "nonce_hex": "76c19d16584eca2bf2ce4343",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000405|2027-06-23T00:00:00Z|8807e1cadebc2756be24228b06c910fbf8d5000d8cfcdf904aba3a610237033a",
  "ciphertext_b64": "YxQOnPFsuxfQBEwGM9+AFY6H+pPb2eusOOQ/wKbrv3GEL1HhaXogI/kIk6cuJEPU1SNue5+ulItUptIR2ZiS5WPho/0ZVlcQx6kfM8B9rkph/gO8XpuQCdAGWNixOMpSQUuaafYFdQ5lh2yNQS8SyP55t+pCajKiX35EdTc41Nu5qKbDxZJxVRRVqybUbJ+AMSy74Co6XcZ18cMDxktOC7LiiIps/iA/WXpq0vwZU/P71Bo1KqXd8xZyK/r3OQ8I1NzTYztZECbaihZhB7/0nZeDwgDpgSmXqIgF0Uj/qKdicehSg9QsOr7Vd+VMkbLF+AYM8tCkJ9MUkaPdrUX8295fyz3QXqg8wUXhMzqSfIgLWCywkhCqQZ5v9Xt3xzHUKn5IMrklPLw2iuM3VX8yln7A1fha3UT3fh4L9vJ1QM1VmUXwWIlTiBFn9tiQw/m9Z+dY6NIUWnzEnn4m0qG9x/ThGa8eXMG1Yv1LkKJwKhKCf3uefOTH/JE6Jhp1cwSUPGPPkG+ZT9YNnZeRunpR/vtpt8Na5qIFWDEyOC9yoS8djYmxxhMSWiN+I1hUlMkEoe3Wi5hLjLlxjRbwi7LHQrr+MQ+IcTtvyN27JFyTE9rQvOY+kNxxxxjl5WxYRie3tHNTft04C1DPaO/2qmQrGO3ACDCfn6zJRGqi4hic2OMcScYcXqJKZdO93VoUpMlLDpwtID81b+aYOj6MOSoo/fDAQs1uORfEWl8hDqBBwFcRnqDaio1YU2pnW4WuCqWLLziX3duVGT46LBbzJ3A/qo2ehYXQfdbUBZUo3cvJZ5osAeFX7ik6Vu2WqXUszt034rKsQDCZsb6l74KIsI54Id6nbMm2n7L+wW5XHhv1cuHDn3x5UD9B5Gt4aGN7VKzFv5wbn66ljYQScGyL0CNKccQSabpWcNONKdIEeQ+L+il1zvxrVdrwCuIR/McNUPDaQOZ4HpbW6So9XP3FLMNoTOhTyP6inJqv5XB3fiCHjIHCBAm11exQMmxFcuscqo5UM2gmKU7lGWySlOZUf/Es2xycY2LuvqFJXxvGArporh4TrqnaxHQBktaPbqAM/YrM4KxIJIYxC4+tEOyZv3QeOElZsHGjzGjQJoqQFyaFr0z7iDDT0mz5fAlyphOfFrbwxmMvJkPBykhPrhDCQafsx773E/9BjhYvsxELIUTBZ3DvWnij/6cm4kzpNPphMWa7G+JgDvgiJff4SFdTsLG7JobFqQv30MEMxBOqzLqGH04D6OGXUzEa6hHlY/Ck/nvFflkuxZmDqBIjISLSSzqTUFERRVZzzEi+53pe49CDP7XigNEtuNC6Dg393wnIm/xHS00+VCLoM3SOuBrdniLO9USoP2EKrTRyzSZOUyEAXUQ11q6Frlg8JJTvkFFa28EiYR/QogmvfJU7BpfPyZhuUjAj1G5w47BuPK4aI3D8fKpnvx6aJyrsYMaTihKP5cM8XcyciSIQGwbUFbs7LpuRZOhidJcZGs5eGqqpXu5GzgZT7NGF3GXbM0kToZV12I/CCiBEpO0vga+5z0zl3wy3+Ugm2WqvkHNRjbHYfU6SSApzbCAhcMu6CTzzHI9gTx9TSZtjiceBnHYq7miZikK3+/4IWKqW6x2L5yjCo33aFtm0z1OQ8DO5o1iD1g=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000405 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
