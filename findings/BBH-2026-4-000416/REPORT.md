# [BBH-2026-4-000416] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000416` |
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
| **Plaintext Commitment (`SHA-256`)** | `17ce3568a1a18b2522d819e569470f85a2d8f2bafe9680af5d6a79a8e54c56e1` |
| **Plaintext Size** | `1146` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000416",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1146,
  "plaintext_sha256": "17ce3568a1a18b2522d819e569470f85a2d8f2bafe9680af5d6a79a8e54c56e1",
  "salt_hex": "c041fc953034350151d525772883b436423e815ad02a775d6bb3a178f8b12f8f",
  "nonce_hex": "4159332bfdc4077f6b326243",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000416|2027-01-07T00:00:00Z|17ce3568a1a18b2522d819e569470f85a2d8f2bafe9680af5d6a79a8e54c56e1",
  "ciphertext_b64": "g3+Cxh4Qxe/TU3tuDBLu6VX0f0RduP574CWEwwzzz+pqaEWjuVpwRHHpHu7PJOaqSbLMPlHLD1FjRMnfbzmjMgR3t1FdVNpSrv3w8AYNMqstS3XUq0+A+6orpStBjGnx0f+gZVGZkj7xt/+aCB6o7+cOXiDtv9RhCJYY/gXKjGwC3jMW88GlGXDm3moaEsQsFGSdV5uRK9rCly0fudKSTlK02hS4HzxQNbbj8rhWRNkW0qK8I3IOYleMktIJAhvC7zodacuhFMsHy4IoEtjXxtSb8rxCjmVw3mHKy86nnznjosrS4s3E+IE17kWGy31cpWl6buri2EAwA/qt3f+FE2TLYRilRR1iv2iJAG10RKR4HLogvcCsPyQ6DOjG3EctJnnjg9Gv4GOQQAtceWEkGrhJuVDAY6Dap+iA4QvenTBgfXIzM/tzLgt4VQmz1XtKOwyRb8bUsrvcRzJkWiTwKY6MzcDpmpYwZ9cB+pbU7nXcqiBvYecfdWqYvKbKxGpFwc6tnHVPkoi1vfAqND6tQXVhDQB83enb3agRykQv3GYfDaSR95HHgtCpiB/u9NQqtAh+/x9LGJe45d+1qVZrSnKBfpMnfWs4a1/jc1Ji0uLHKF3W33uRGbvruZvfU3GtjKqsTLKlieDIzCNu/IwHgEFzyMJYiu2oLsepU6FkhZ+k3a693yQPQ0U2n6r9oHtl1MGWK2pOGQE2Fom2VAU0dmD5iQFmS8Guwo9tSWkaDd2GTMDHyduX9vFKARlS1QI+ACbfceAAgx7+7CC9Kgkftc8ds0YAvqMrP/QWX4bOV3CLRoGRPkFMdHf805XpPJysoAg3ZPX9swP7pg7JYzoaa4aZluB7y4bTGVpaRwnmzbPnGv7e6mTfFOOy/pO/+qklCBS1Zs09ilTgbA4oItkjJssVrc8AaeX3E8Nuz0FxrpNaTGFBVMnp1kpZgPw8aAB1aDYHvvhuBn/G30/7/cAgI/Pwnz8mmGT6CiITee5Voa8CrzIlOdnhFYcSR9mhyd3ZRIRaBHAACvs6g6ubm8IvSIr2Birc9KC+arojPPDJCfB7Hd+6xPZM0NV7K2KG/Xj2U7SE23HoKtst2K32SIkHQx8gqd7yVVskZUDGJPvBXHJGHoDjFcRAYQ9E/megwKWg6k498lTy3+HSWwRqRsWBIK6w0p2k75BTNrBxv6UwkeZyTm0rsONOFcwg1Rp4w6xwr4SaZBzoBWLSpfqKw2/VwEDuDAvxexGHy718kRmt/8WrY2z2MNb199NK6EZFNWFaKSmJo4ljl+ofsPkcR7jxwmhgswKyVlU5qLf7EkTROZfhLnE1eIDO0Lk+0cxTvEhL4RfCEUoL3QSBQcUDhTTP/mP34Idx7/M7GWyfcXiptdeLdaVMjYwiriVxKpK4uY7rZsWE7QSkYG6zioT/+EgGZWmx8fznSCO57kvxuE89Ni878OLxPAXkjEAQbXb41tCcpVl7m665kgSwX59aBq31JV5yADKkIccSHsnlzQVpf+Onk8xNmCX1NI5/7DK7S7FfFPoILwcUpebsiA=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000416 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
