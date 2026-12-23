# [BBH-2026-4-000414] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000414` |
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
| **Plaintext Commitment (`SHA-256`)** | `571ce1eb8fad9012c5dcac348f3ac8025262e9b0958e029329b433feaa802a7f` |
| **Plaintext Size** | `1083` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000414",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1083,
  "plaintext_sha256": "571ce1eb8fad9012c5dcac348f3ac8025262e9b0958e029329b433feaa802a7f",
  "salt_hex": "abffdacef99698f8150d92803aece1c1406e577ad342c633d38d0c0bb0eda1e9",
  "nonce_hex": "25bcd76ad9f3070c59693404",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000414|2027-01-07T00:00:00Z|571ce1eb8fad9012c5dcac348f3ac8025262e9b0958e029329b433feaa802a7f",
  "ciphertext_b64": "HeZdVmGexO+DJGL5U8olosZaA9aFJkwWyNZqUX0oI+9Z/NBRafweS363BDuXStV89tAYnRiRKOoAjGa5OyNNIYNe+WFuBIh3VrRiOYQq214E+8INO/bWbgLub1r4G4y0GWrsM29O1ng3tFHsFthEEF4PuNsazZCxqpkRDvREItArAhTJQ8AU6R6Lgrje/cpjRsEzKPci9N5NkleiKEHtxHjll/U+Kh54/p1ELzw6a9EfuGl8lscKra+YRDhs3CpJd5Kj526Assy/2djgeaIxCDorH+DLFAxLXzCvBXi6CcfHiacfSZg23FvfapgBwv3YBczSiy8yjSwWqS6rXOKEtMxa9V87WTqG/W9e/kFzqNmBemT9xY5W9wM7bPF/Eass02hwNE/H0R5ocijom5JtaXLMoOC6I44wNrSuv4u6zeolAPL1ZV7Y7FRGBOD/M5hP2Gc89VmkEE1KDkdCkAzYpCuKxHAWwrlTLJ4eBpjPOn9bxcuAEPy2xx3C52pqscCgO+3YVLe9UqObD6BNwoy05J1BpkV6Yeg7zav+HeF5IUBntR19gcWhS8bvuZjrXR6cIZRiUSOyMrFJ97PCAe33rGoNSolqgrNhPJKi/+aiSUnlsvKDaRU0bL5Bta9B0Lo3AXH0yqVtnC8QozJcCt+zoNkyy/aBOf4Egp6I2t0rDq9xmdqVvzN9xbNflsW3zhJtelY12juf3ZqRxYN3t6suPQyQJhRspIjDZ/NH5u5CrygdJyglJk/W2NXycA/qS8Cfs5PviMIh9UB7hWSkrsJdq7FYeKSRT+Yfw6HhZIJOkDszzadJCIFg4TW/CGViQfnLGQr+GwYkwlnrqmZQKddya4uGRGcIkHXZAR+xT4ReWEb5yba1cQMj93jmG9GDLy3J+bgK3GBcAO5vKt8fcgR4So1+XuDbwOw4UO07FJ/AEs5ZQsVTeJRTEg1CbzW02LFMV+23P63WHkJdfHzE91INPSkoaof0iKxN9gwXu5AmEQT0khNEXCgL0f+PGxC4tnNoGGNNA5YF7QsgWOL2LUI+nOtrVa0i3iGKdas74Whr8p0BBo26vJLAsZlQvqAp2LkGiwMsSe9pu+lA50rehdHqOmbHEsasxJD0YSAjuOvVN8FdsAEnGZFW0dxUo09AIDkSlXquuNIcT9sKRZUzKtZaOkAA0GJGTACsJk/XLcE3Rstd7IfqsdsyzIEN8cjOt0dLPJI2gVCAXA6ZVNuPEnnzGQvtkw1DIt1XxyaqjWV+yePKzaqIiaNXUJrmVEwxxP8y/EuSdmI36BnsjL0MAbCBRJ1TF+/ayl+jOWJeher9Do6b+SIbMoCPFQYMR//8p3hcboWP6rMztbdJRBzn683i46qXR2v6w0QqNigOZYiRcwqP/1JzkK3EoZJK8Ok4fd2yqwhGuv96qbuvfgxlHjEmITWSsq8r4OjZmGNs7DqohHTHL31O8CrUMN5IYQ=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000414 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
