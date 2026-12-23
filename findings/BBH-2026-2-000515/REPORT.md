# [BBH-2026-2-000515] S2 Medium — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000515` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `62caa46d960c7b8ea9ccfbf74582845a7769696c39c938a4cee9b612c4c6aa2d` |
| **Plaintext Size** | `1379` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000515",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1379,
  "plaintext_sha256": "62caa46d960c7b8ea9ccfbf74582845a7769696c39c938a4cee9b612c4c6aa2d",
  "salt_hex": "3da413c35ad2e3ced17f85ff5536456ad96eaa2a41da2e8ef864200ebf26596f",
  "nonce_hex": "775a27a8b68b525112965c4e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000515|2027-06-23T00:00:00Z|62caa46d960c7b8ea9ccfbf74582845a7769696c39c938a4cee9b612c4c6aa2d",
  "ciphertext_b64": "5/+GIXpRnoc0uOgCYYSGEVOe06RdlVm5dEQAe6xgWKWIUF7YAme+MedSBOBh39NaX3P7oFDf9ydLrMmuh8Jr/ouC2R4IadaJ8uMfhLsTMT65eas4+ptYW/lqwSz2JDKb2yt4zKrgSBS8uZccYmgEmZihN6zUvg1Kpf6VvXNXwP6Ci2gPXkEzOHqg7fD0/z/NBGV9TPomH02dtcCxHWyKV2kyvh4LwtHjYeEEaVvnS9DA4gPyz95jov0TxcCiyYFsc3yZAdpl7gPAyy5R0+QNsNbGfKHmW0t1bhc5d9avs4g/bbHQQINFOgmVJ391sO3Rw9pmL+kbZddWUO7P+XOZBkuBPwSbP+hdvZa4y2yYhnLxpIVyWhskbjgs+jADUsB3PVRy5Z6HI+K6BPcbmIZkeDua7wY2+TIncgTkcWLPymixiZfQa632D1WitJukSWrlmvFv7WXoQ9nfkBclp5bL+EwPdTVBr5rJi4mKGMyNUeQqQPfShFQqVNICQ3ilqrOqUkE/wx1puNEuOlIqDTvwJXQRxExSKiY11vf9y0fiwWZtSLmkrVsP+faZ3gxoWyQnYiD/fZFDGc+gGPAoFdllLeAF9GmQ34H4NUz470yYjKb17lZf5UYp5Cn2v/Muu+SIaJoZP4MrxJzCYD9KMRqehQtqLw6ix5Y8gUE5GocoMIzm5zBtRSFd8mMtq8qz9o1Ewfncu4F4iqAru7KOpaxqAU/HWX//IV7G1rKlR3LbvSAhUbxeWwEL3BPkPojlC40FsaT+cQZe0wjdmFZbnEMPtuPzPrTJT4g4XB7F60aZzLQAhLBRuXme9oENcrpHROXhXr0f32mhgZN2SMAuySuZdhUpcQKzqQrVeOuHY7wHwABXpRqlNKShGh6jEjaUvou8t4Nu+nJl6b6TA39cQI1nJ/y1ZJEpniqTSDjUEcpkMGoaZh2B0SCAkYCm93f3sLooP3CnHe/z06aMgJ91YN1BpF9XGDgUD0X2WGYSunBLiZcchfaIKjBi0+RP6B7Kmo88eppI90awj8SmGd7Hz2HGY5qFGHu1r9yBr1VZmG5jwPA/wYgjAAcuA3hzsEMhezt/nZowTwhy1pFOaudy47mH44OZJrDK3EvuC7tN9QF6/g5PCRFwo89IvjDQzxTplr01TCYw8WhUZ+3X6rnWF1EDAmFulLeGmRHBPBhIF/Ym+XFzAfgHN8FhViRiUZ8J/WYTIVi/efeU8wm2tVf4JehegCJPVSOOe1Z3Cqs7OWVdmAGNfCoxmtceIUPaTHtDv4I28Ha8Q77xz+H9n2XDJa3xeFsr7TLV5E2OAjT08I4nhm5Sqk7y6wJBjbTITslyuu1hhvzAA8dNWEDVs+l+g2q4DZBYt9LYSFMBF/8CYEUwD9R5C0hFekhfUswdIQCSb2lcw4ZlyPYLB0Yydg7n8P2gFxbW1iXSBJagI1W9jaL8YfNNSv2FpMUyu36zEyvogzPzAT9VsV2cXAfIaQLTtBywf2q+j4kclh3EwV2XFlRZwZMpvP7qjtvk3I+EDLwgsLv8QO3ADSHH2pp8IpF6xfoPm5AH46dw2Zy/UoftnI3MIS2kf73XCkjPy9zUimFfNom9bqziZSVi/qL9CKad4HE4+lrepPFw1oeefjZVCMb7qoRXsAsDAVSMB0kYEaiN1gjMWTZ3Ty1PElZvCOU4y0wID/NH6DEohIvanwwz1HNAO/fJPUwUrFifp7XkKq4KtzSPyb5Gtk8OrU+d3aU+8DOKvqCdz0pjrq4kstyONYeLnMo31qXlhrA+Iiz4InXAzqLgx88DUEZrdg2Pqg5t2VYrMKJf5JO9mIqnNk5jmejwoEBFAhNJLeojZ5N6DaY+V2u3eL0V"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000515 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
