# [BBH-2026-2-000774] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000774` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BNT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `290442d50adf3d7278969e483a4acfb0e2e976fab6eaba4c288b8c117671e6fc` |
| **Plaintext Size** | `1263` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000774",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1263,
  "plaintext_sha256": "290442d50adf3d7278969e483a4acfb0e2e976fab6eaba4c288b8c117671e6fc",
  "salt_hex": "e8b0673857a26b234b7dac4a1a3e70842a3fb0ef33f1a5ff855ef34617627339",
  "nonce_hex": "7ffac7494245c1b91d7e963a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000774|2027-01-07T00:00:00Z|290442d50adf3d7278969e483a4acfb0e2e976fab6eaba4c288b8c117671e6fc",
  "ciphertext_b64": "V46tW9x+vYaX5nsjc96Hfy/KSwoF5VHu47aEBxRATsBeTgBtbpviPARpRSDFz8Oo51aXrJrX6zLm1f60moqRe/vDun59YBMCXBBobQp53kC0Cg6xzItqDMxWwNPAb4C0loI87fFg4CMA70fDsSJ64GH79enDbDGWmVN36iPkG8649OR/cb3RWwju/avFhj0FvCiwXiB3erHP/S//XLMsC1aflBUXLxmh0fLbJKC2sWxLP4IV1lgKYYEJqg8jaXdKqOVpla+JpLEEdWOpCX/jwPPKJJFjuM4d0+FnNUOpGRjOcVZGpaHJbs/uCuozuHjqlQr2s6NNy+hU4BmCuZLhml7MOWHV5Mdj8bpoxWOv9Ap95Je0PzD1iz//ubEDvq0eJnty170SxshHZQAs6Uc8pvXcpcJyQ+dO8RdLksk+jWDUJp6l7p6uM06ZKh7lbQXcKCdpYJplDNQ8YieXUhFLBWQDGweRkyjQM9+sRj3Db4GHWpWxBd6bN1RvgCeEr/yWV9En7rhISJcwwF3pYrZnuucH5C1t1YqxPHgoOLjlSXvvLfL2aj5eXp4TqRXhW9bg3yUO0YLHadsA07yrhdfe6vPTjfKNF2nhGW9UWPfHgIx8YCed/eNlghnr66DmkNL3t9IitP3lfdwxfO7frioT5bzHuSxzI/iIrLqlOcpeVLQqZRpbGGcXnlHU+I3eV8wuqJULPQyRNRwqkHLFMkaaUgx+mazClwDzd5SOnOLr3EJJHLID4Y4UtCp9qtwJVAjzKqNSqrQCwXzngzcxhVxatjBaLgSW0VMej7+bBAUES/Xoo97nJ8Wfv6CfqbCbLFBTFqY4rNqxlJzQG+0zqXRkS7pESaB9SURT4hpAv1SSmlK8xe2fBZ260JyJa/bbeNnl37qTRtfzpDG8eLTOPYngzSkjAIGLhXZUk+c8/ZzgJf4gvcYFhFt6d9uUWy7caY6xenD2Q6zq10kekvpQyhQ/L4Wx8xI63d3nTeBr7BbaAOk1iMf0StnP15jOskDYTnTN5BV/hn5YeoIv+ROjxE9fD1qXc5y8Om9RQ8uIyDS3bqyB1/889n8XkpkEnOcm7IO/G21/46RqAB+pUVaj0Xx7aKweV94F5XM3351X8EgMegejFqPqaJ4iEWmtgGhVhAJe4a8BIDoZdxc1HevRz7hWWZ0OXUFGZ+lPF1u22O675j0ump1lX5V4rx9awxZwOSnkDrLKhJ6CQnM9+zulbYnzzTt+tPCjbkPQBR3WfRshoyRJN/hsT8+ZdDdoskuPdHFG1plUyQyHYIkWOdl+lElUyDxtOizFU5DkVcr4TM0fvn15dkNK2wqXD3qL+W/6z1EKZDUs729OCi+JtjeIR9Ulc62vBJUc7/Tdpy1zQTYa1eZcX2440sUedKJUpluoKFg/A5nSv3tM2GfovEK0w74t52CKRYIb3tBtr4FpvdB6LxjbMYWuVKivAMYGogCKxpuCOKNkuYfgJkhimNj6tBZWspiqQBQpwQek4Ixsl9r4ECbKDkl6MbUknbWcBl8xZYVWRw8LQp6GhUgRzpUSW7qfHQPTEGJHNibxb7JAqC3eJbReqHjM3Jqe5Vu7h8AVrruAmBI96mZEugGafMeAT9wQFBunBrMKirMbPC+f9qQ8pw8pcp4RSbpbomFVccuMXxAlNvf2iLYNBtlZGHQ0jTG8G3/CEo8OrCGVVUcczGtpdA=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000774 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
