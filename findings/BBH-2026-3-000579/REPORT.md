# [BBH-2026-3-000579] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000579` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `57a089b66a043b1355fb9d5ff37aff3f9637906ebb0da0ffe8da4b58f06e93a7` |
| **Plaintext Size** | `1305` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000579",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1305,
  "plaintext_sha256": "57a089b66a043b1355fb9d5ff37aff3f9637906ebb0da0ffe8da4b58f06e93a7",
  "salt_hex": "f048458e22c48d9aeacec31b0cb2223dc24b51b99634f843d0187ec3f48d0d70",
  "nonce_hex": "9cc745b67ef7b1ff61082a82",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000579|2027-06-23T00:00:00Z|57a089b66a043b1355fb9d5ff37aff3f9637906ebb0da0ffe8da4b58f06e93a7",
  "ciphertext_b64": "OQaLzWUtAq6Y5BDisKFuCbyrT7ky+cq/BQnSeFcVNVc25Hr+I2+YBA9i+bfTX3H1vX2p75JggjhxJqV2q8DgZqdWW7fQjRf/JHS5C/u7Y3TIvFqRyThoNCkW5Iu0AGf4OpRVn2id0WqhUABBvg1+9bjwMHajyPnT/gxJRIhHZOVH4pjhbAJTNYflzUwujDeYwON0jUFxd+/l0bPs71HRrErJej8Hm/k3Y7HQYHoj7zYKe11QdyzY024qQ8HocwH25mYaTZMRyMf84LsPbvYBPsaOfacHKl+G+wqyauZua8uPNB/9DVeKR8+jSsFjrRi4xsw13obftR9DAru51HNPGpWjFAhBgH6oYI0M0DKo1L0nwZp7aq6pNCQ811rleE2riMcDweq8Ch1zfWMpPwQKT7K71C8GGqv4/QxJLt6Vm+t8m4d9TIiF9BtIN6GtXYadRKPb3NqYdhPCjq4jEDj8+zISc85csgFSyj7IvctBfHCYd1Z8DJ3A6sI0jyNVmg14v1WE71N7DLgob2HMSz+3/bI36nM7vIKGsbbhRPlV7ixUMqJJi4EmVEQ5DR4MBdlkWevoSKbjBOtJ717t9t9TZDWt3Mea7oBMM8KimJ4jfb27DT0Tn8W4Ha03nvny1Nard2ckpk0xVSIEdldeDlLDIufx8Q2DRKcTsgzDnV3SNsWPloUWGcw6wGZ4qGVE0/1ZEXyK9KWkaJ1aB4GGct0KTNSoNpSU3IrG72S1ZyavNbz/d7vd5FhtiDDrkVMIQ+JyemseKRiREv0gIAcJbfpP7ZlPzM0EooWMRg7Lf/58uzYMGtnJc8KYfzWR5QvRvhqgXz487KFojbkExlDU3OA5lvrurHhQ1zD52zwHytZdPGNy9N+TbP+QL2Rs6atBu0+ol+FPHbnL1AK80vlMY4AdCR/al+R4DHPyK0k7W30gEB/gZZGw2Oavl60Oq+WpotFpfpG4XL58hyoAx4L8mA5JZrmDgTImBD2tKvoifyMpDZ3QwAh+x1TfB00lPq7YbIr1qdCPLw10r9wuWNt7Xw+Ob57DpMrbmXj6P51eo0pta4QkMoVmO1jD84ldDyK8a+mGVFHDEC2fXDsBlBBHKP4eBZvk4xQPG5ZXxoTXydcxYMY7B9fQ3w4N/qULH7V45hehcVW47A50aBrbhhdApeKV20JwOyQTxU1PIw5NtxpQNKlXFldnBZnoMfPWi3f+9q0EvQ63IV1ZCYcHuQO0uf+g8rhRO7nB9g61jZfW+gchLzBEoJYfYZanvy+7meJDAMnC/3JUgN8Ho097ezUQzf+PSQYXFdvFg5KPCsDBEMtWOAHCEAe0+GUSNcbxtOzy+Z03WuNfE7WcJQ2hfmeuGh/hd8YoyoP5qFIImOEEseS9VlwOioMp8L1HHa11if3FeMfNEfaPCGEpx2cXvMl1kIhlTKJA+m8BGI9r4u03SMZrBiVxQjaatELpB8Vge/rpnOO1IB/W7Fk5iLO/cUkDWN0o5DMun8uFNwugKIiTJDTiBYhYfQJOFVfJnO3aeRBHLlx7yyneocrm9HAE5lIqUvtL1NxTRSo2O4m9zgPFZ5MN07kes+O0sSVQZm07B+9XzlGpg4taiheR5en0iCUtu6XH0ujW4na3aZBMycPVNXk7pvpCtpeSiaVVRhW/RkaF/BA3lnyfjlqcxlJcRQfc1S7OD86YpJtQLgeFGQp4N3PffkbiceH91XvdPP7b8juk35XLVQxNkcb+V/bEKL+6ascz9mlEoSh8hMTkrw=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000579 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
