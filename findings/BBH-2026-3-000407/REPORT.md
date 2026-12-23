# [BBH-2026-3-000407] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000407` |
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
| **Plaintext Commitment (`SHA-256`)** | `d56cf012ffa2d66ec74e7fb1870fbfd077ff18981e125ddb26c4d67980e6db63` |
| **Plaintext Size** | `1203` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000407",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1203,
  "plaintext_sha256": "d56cf012ffa2d66ec74e7fb1870fbfd077ff18981e125ddb26c4d67980e6db63",
  "salt_hex": "6daf9c27be8129bf6a67c6f7329ab8ffadfcbc39aacfc8dd16f6fa4f19cf2624",
  "nonce_hex": "21181927a59d8e19e2b37dbb",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000407|2027-06-23T00:00:00Z|d56cf012ffa2d66ec74e7fb1870fbfd077ff18981e125ddb26c4d67980e6db63",
  "ciphertext_b64": "ycNJGwI1xe5390S4enmVK8jTE1obRqP9Fk16dvp5CmqLYDKuIJzer2u9f8E20KEyvTmi1hs+6fwzHkPguodyrrycSKCjdm8qoUah4bqWFWl3fuJOH/uW8jfdoHhYnZZ2OzHjpGcnx6oPepqnuNM6iiEF1BMY4B7xSru9H3xElmj9WjR/IZn48DmCo23IIf70S8FGNUvX3/l/9vO5BsskEr8h3vNXaP3p3mogdUbXOuIg7WDbDfnwbJWFS5Zue+fU0qhvulyWabLk3fGrgfM4HoU4tQ/LFA94EPPaemtWfCiV3YX0ULCyg4ENZtJvsPOtwXL9x4tycXuoN7qacC891bkx6+e1nOO/n6SOXzN9blW+R1+qHAs28ov3+RKs+fIHDtWbzGd9bBE5qb73ZBxhqtRNG/E0po7w8yd0M6dzOAkldAtOzWNLe/VX/emzmBnjrOs7PJHhemJ/Ws+zZQyAly4oA+3zhhiivX31Is4ltiPYtVR2gAO0mR4vc2E1KzsEnGr4mcHB0zaGJtWrrNnkkRkLFO9LdEL7OevJYiV6AjUDaPvkWgZm+/sssR7HSbwPDMHDjwninkq8hJHQEZw1V76FvsX2nx3hxL/8u8eEumTpjKOgEhdGsCqWayH9j7WYu5mNkHNe+QTZfnEYxye2C8TGZftzx/cnwlZIH/YG0pZFjLq/CkyWzN+58MkkKATbGas0ruXQ4Ydby8kc8CrkBKgB//EOEbcOuogLbB/uJCRhRhvNeWXDKd5dI1XLMKAgN3txcSUZqod8qu9351L95FHzyRgyAt/bGMoPlXR20K5OF4ryeq67KsEtn5ebQtiG9Mj0fsSk5g5mvzgu7Vt80ejrA9oiEV0rU+z56qfsdp19OkBR6na0A2zVA4qF89NuFioTE09vdz3KXSMckaZkfDpPFeyblzAmzPX0lrs4Uqwdqz8FxGQF1KGuojkjpXBMhPI2kL2IfmldLJTRb6hEThBglx4SRVTClSyFVjU5+0Zj4HGfj8DBd8JYwZlmh54iaf+KXpYUGmpAa/B9HkIHtEvqY+ZzlSflWp5cm4pxO4zOl6Cx4znv4ZnkkgPfYESpXCfWU0wobflYUWeqPGsyaeOSt9pVSGKI0Zc2uUareOiS9fljkWfHMeinHmNcRK/SHhNL0iN+rwr+vNQulfVY+adtwL7Ocndau2NqYCsxk+mhg9Dor0RcK5vU/mUt9PZpZMnyUXMOx0kC42x83AL2rGvIbRLI4iDfso6BclGOrIFBDa/koiF/MWnBB5EQX9fnDlZ1VAHWhukx8sJjQVdvmU5/ApLzuvv+kCR6vQOrMct6JAmsF6CYQH2tf9PQBRIY7/me9igbkBId8v1sVgLEw7zzfP5rlrliI5dkIIeMg1KIW/+lz11g1WoaVa/V37ej4ET1O/8PchWvkinvSWsRA8lRQhGntGeGgOEtKwD+9mPWdAtB0OMfz8pkntv/3U8IsfDOmT6dY5PTXd+3TQpFDhpefPDpuFuLU/XFK1NyaH9hHwcyWCgfv0joIKEDfoym7EURNFNmHohvb55xQ5a5iQxRKElaEpP0sl9uGhzQ49ASWqz98TEPgxl1LwBwP2xAJuPPLqrwR6/41YzXECpCiUfR0g=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000407 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
