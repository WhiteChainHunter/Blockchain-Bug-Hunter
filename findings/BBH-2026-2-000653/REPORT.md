# [BBH-2026-2-000653] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000653` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `0a31c01cc18eebe17480614ee5f8e964e29921feae773058f6d05fe707d79049` |
| **Plaintext Size** | `2174` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000653",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2174,
  "plaintext_sha256": "0a31c01cc18eebe17480614ee5f8e964e29921feae773058f6d05fe707d79049",
  "salt_hex": "e1d905f46ef185f76672ca8910c7c9b3292ad33ef5c5ad928e7bbac1202ff17d",
  "nonce_hex": "982aa2329f1838d23e73c6f0",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000653|2027-06-23T00:00:00Z|0a31c01cc18eebe17480614ee5f8e964e29921feae773058f6d05fe707d79049",
  "ciphertext_b64": "G+ty8WQS/PJ50cW5qt1waZyQfxwHMzz46LWhzDZv/Z9w4Vvl0em6jHemvt4+zBPXhNqckT/TVy+NdazcSKzafaJ6UFu1FxES31QBl5OOSFTgovul4RO+4imlO3Rwu3Yl8s9hs/cHjEJBtZnNMxkmK55PIM+kh/DfojFySwYR+O8B7JA97nskTYfaCQ4faUeKAHhIG0ucWPOyq5Dyxs7TxNIaMzDuMj4fshozbjLcCYM+1YwRdI3qmHAPEKE3XZor82SZH0ueEbLlhpiRQhZUGIlmlXjEWHnoiJTeC0wQvxQ9NEm59767ePBQuhtV8kr0UVXbNEQDD5k4NsW8pasHDpVU8wAf+eQYtfQ7YLZHXrPmvV3H0JWhJgrJujSqUjefUsTgixKxv3ipB8Ua6PUPm7/Pp4NmhA4Un46Egb0Meh25Oa2LdBgqTWAHgsMSyyGuBU7qWeC3JcpUVAvbNIk2AiitzZuKoUen+PGrzFaCo+nG+k3UjQTyqcmlcA0kTVC9+sS5JDkCOVOEBRvHOc8dML0ZHHAkQx2OvCJaFp20Lhu5Kucm4Cr6K3dc9Epr9pOk6jgpJ9GtXGuHVU/Kd9wlbS6yAwfENbVIjMoBUmyGPi6y20GvCU6wG7iUp+I8We+pVTs9hBkI8oLGD5Vp3gfReHBySJzu6uADlBRjbAmI+JDTMuscPiRzKycCN8qHsnwUPMRXLSF0uPJx2QRIN1z6EzgNGzPCFYCbH3GACKLN4EuLHTyQ7M2idVbhxfo9yN2/W/UxXat0y6Q6YhHQGChdSaWIYwQ//sbY7gNpfDkoUXZx7uWtTpFVm8a4xxYLgoXtq9JqHCTb7pL91Jlz21uMOufVtSsoLngDJ3ST1eg8kVxhi226xqNVb20hwnBgw1zFu2nFZelX+p3C3WEFeo/36/nTTV81BWSI6+/fQXT7QtWGAHPIbLLWK2E3/gH+U71Pa6ndYAPfJgkrzmwxAnsWO72nn0UM5NzrMvXEqDem+9g/lkgHWcC2xZI8vC9vEos98S9QD0RXDkeduA5q/x6xkUfX7PIVHh0/8VU0NFsRQYvYOue2hf8x881yeEK98m2dA7q8Nw5DLPCgb+CZDuHV8EEwxrtZeeQiTIxokpvXL47A8SBcKO3orcn7lIlnGrVB30MLqEEVhxj+bA6Y4UqYhlj5M3gJmVU/H7DZXaP+mxzAdcv7ZKKML448Q2BpT6u/oMXIKRdteURQ/LS8i3hJuHP1SJTvYCMUM0i1MK7UFGRySE54ZRvC+btEBmN7x2AF+9Wh3TTtqc+ROn6FqbLcju3CFdXVLTxRzVv0Fnds9yv2/+/v68An2jjQYbGJye+m9VuAgsn+5Z8hkgWbBhUO/mbR4hAT2vSGwQo/VbHqXL1L0+kRXu3U2/flv+a/F/8GdGKJ8DdJ+lKh0A79+y6sgmuYt8ttWcxE9ehFACSuqx3AhxnuvhFe0XdC0Ul7kVrabFjbJUrRaCHtjvn/9ZTUYGUtq2lkzqwUfgtibRi0eHKaXFF+nGxjpwcrpAfQEM9rK9m1glnquZzQJyB2/iBXngVCfB4UI0ooQFgUZlCgCU0A6GkIIlzRqRIzCY07oQBc4MGVgJ20vQKY8rrOOLmHtbqM+LbDwH4fPCajV7qItABtu5mrtOWx6SXRWkyaq1wVt/tv3d6UCNMWXjLT8aZjI6TwZzLMsbzlztkKrWRQbjHmsR2RFSlk7qgZduetIK0Aa3ChMltME8zBP+nn4L3QWzsVKpQIt3JMRKgQN/8w5LIYuqHe0mv72WnTZ/o6EVmsMXiaU6f7jaaD21DKlcGbs4e+OTSH6AZqDjuG3pqdz4QVdUsPoiRrLzqwIRvSGVuvVRQa3+Ew4IFGiwyjbuu6pfaSV/EtUnU50ayAgl6mZfupOdWIIAaZr2xxVVAk/fiJf5CmYMB1tUmLcmxjwauDsSkj/R5vo12dMR27UzSXZzZMTx0rITQe+3+iXctnaokbXCuXCB7NYokYBqjteftEiSTU+qVj88DI5gasQomdretgucpG+Xm1nCceqkKiia6LGZaEIw+X76J/EK/8SVWUpciN7V2F2oOpf2mJXmt3XF7GYLwlSM7NYC7ft7p4U3fNNGQo+EAtFZV+QY4JGXt4P8B6jdSwZ2BA2GCwJARTAaREnYjVoBgeij6iW45Y/MlIpt+/nMWiy8CYOaLAN1scwslOicX0tZEdrfbITVUDNnOlgXceepvG84AuuKbnd1l8oLunBdIPKmSiZfk5wnTfy/j9bZzg1C/+UkVJa1vZm5BvBzaWzkqzwKSra582fmppkzq3uqCLKvyex7YHB1GyT9/Fdf9fyJj65ppVWXpcYbALIWj1dEOeKedyZOsOg2TNhStmoqByAisIcz67YDjmrJNCQbk+Uzp9xVOzNETv5TG6R+J3XiJaQnJXTE162YHymbGuYCncqDYEfnfLfKkw6FYL2M9aAom2tDy67SHcm7cSzW0u2O4m6PNhsHA21meiqPAMTnxdVQTcEGu0t4Fi1ABGpgLF312G0qzsgDN222bE+YhNw5XG7wETN08mOWFcErHLfRu2555aMpBtoPsq0fzOWdU3kU+hn/p+vFeDR2/Q6WefpcZ+RlHWZgmShMi2uB8ZLKfAxiMzzDnA1TcNtvdg5sfrqKrLSJMaHEFJzcrqyE1a7/eelmiBKT8oCFCOD33YYjX0A3R/5soWC6ztPmq/LeKT086kBTzAxQFfslt4XHx3guaUNCk8HLDL6CQboR2dXFtba2wbSeMiSmNJZ/zb8nKW5QK0ILuGeDetBSiexAe18uRTT13RqTgHNum7YSBxYAywLSlSZ+NTb0Hqi2Z8ckPkFPXr4/vF1EbjX7ZF+NTUiqfw5Z6sexAubsXfFgxIF8M5TnsSy8XNSie4IA0xyBPn+GX7CqUwrbID"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000653 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
