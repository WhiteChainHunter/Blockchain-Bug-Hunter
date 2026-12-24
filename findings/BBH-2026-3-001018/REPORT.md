# [BBH-2026-3-001018] S3 Low — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001018` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `844aee79a48200db998efde4881dd2f00a6e2842093e97d1711451558b89d45a` |
| **Plaintext Size** | `1226` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001018",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1226,
  "plaintext_sha256": "844aee79a48200db998efde4881dd2f00a6e2842093e97d1711451558b89d45a",
  "salt_hex": "34f9425fa71ea45d621562df75d4769170e0b57ee9463e7f15bec8128cddf671",
  "nonce_hex": "c292f5441fdd11cab1578ee4",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001018|2027-01-24T00:00:00Z|844aee79a48200db998efde4881dd2f00a6e2842093e97d1711451558b89d45a",
  "ciphertext_b64": "VnKehO2xmfvSutDwKHmuSwno9C2RN2qYlrzaV4wHqodk4DLRuhKPaF40HbbpP7SOV5U8t2PxBD1ZF7ZjrwPTO405R39OZjlsV7/4PmeKSqdbPpXwUn8BYG58Ez3gxyRjE4yKRJmwdkK6VKuayhjiUgkJpRwsZN4g8ZonVntDqDRZpZVYLQl6weUQKa+HPhUC721tmeDof6vNz03Y98eropQ/ih+iNTalPHiVURHzfH6uTL+842WyJlpwTm24A3WtGkNU4ss5TqfFWASeQVK6GLFVXUDR6p9bBAWCo4ZQY76sxl28m5DNO7VHOiHc9HUAa+50LTP066EAvJlvbm5iISR9+c4/V3j7um7cv5G1xz1HBLlF6FrtUmxjXgk1Ro01cz2eojiTK/7gRjsHXlia1IRqLW8/TDHQlHvCCODYyeOuaoSPqLwxw2Nd0DZVzv4iKXPlFyGp10CQ/bg/OEPclhnCXIeHwAUD1OMWQdOfUc6uAJ++Ef+W58Xi6vBug37z1CFx26RycZo3CC5DqU1Gvnlo7RYqS7VJSfCziALTsfRNvh1VXuO9wnCjvaiqDX/ET/AvoHsI5fHl/P5KL0wKpGxQphUWUbEI/MFRP8j2ygFx9RJoDJLd7qOc8yvPYReq6crVD3fngmfoYjEZfCQ7PolgAtyXVMgRSIe+TFa3iJvlSB6UCHhrxlwo1rjEZsBrDgSEf8Ast1LVd9vyx+FERPey6S29AZEFuNnXbPsPrD4O66l+WWKyAaL5Bzj1L4spJol/AoCVD6jTQW8IRF/x15ZMbc9tQwHW97BkXjlLPfTtt7ebugPWYmaINwYwzun3Z9nzTHI2eGCrGMayZ/A02kRB6JOaYHNPSDePTLpfxbuJrQd6JvR4E871MYbeo2x19Mxn+pDOX5EP0ZgdDEVot9os4LRWoDw5ZZdgRPLVHohWA5TRYpMtZDguy1LgaLpO43/Iq9RoiWhAfMcUba8gFkVwtKEMTi0B2Ge8Vu1ISU0UliBt7ytP5tS8gNjNnry1lhuUn2dBDhGcvpz8sEaZf6BPRTkU+JG6s8QdMenhZZ+xwCdBqgG0jjnqVeKair//pgfWR9oyC178sgC20DCZ6fJ3oJwTfqOZ9h1YwKYP3E65wT9gsGo8ffXB70H0UB6zpPjZOhW6fNuVMOSXqxpeax4ce37+vRM4bdQrp2d4MEc/oJRMCYhaZJfdT6vHaD+lQl3aA+j/PZYqcPMDLd9wtYMnumGyiNsDZ5VegUwqYu3bFuuzJeFCZ15n9bmeKxx/VRTeVIE7IGGGd0gREbjaIgtoKwvpJxYiNlW1yYG17pO/th9necCu1MJR5VSSnjzz9ROwE42b543ZanJuKXarZ1L3pvY5vrYHYCdiuO3oW4U0KdquIO8cFAl7n+LwSXsPlyRYMIU69PLVElWXGhaxeG+84o9PX3nhidLvXq99Dmlmobi1MgUQTVv22Owpq2HH9MSI4waAhu+dut0HYS8vdVmS29k/To3LBLPaMnHzvz6pt4ThLkuhEW/mGrPtIssu6Wa5xuJeWYVsi1NFPm7ztWWvoPzmS9s1BvLNaCd5RoVWDVb6BcCkXSsxFdAtfu77j1t5s7jXZ3rGdXDm/SiYURWJ2M/fgpQCKRlIANargQoK0/8t/UYXiOe9"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001018 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
