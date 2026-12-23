# [BBH-2026-4-000412] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000412` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `6b8f41e995aa3a110f938d4dce92a5e9e50fe2078f0c846f5386aa2a181094c9` |
| **Plaintext Size** | `1054` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000412",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1054,
  "plaintext_sha256": "6b8f41e995aa3a110f938d4dce92a5e9e50fe2078f0c846f5386aa2a181094c9",
  "salt_hex": "b65daf632ab2b0dd5d7112e8fc1fec805647430bd2459886fa2a33c9a6712498",
  "nonce_hex": "b2bd40ecf14cd3fb594f657d",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000412|2027-06-23T00:00:00Z|6b8f41e995aa3a110f938d4dce92a5e9e50fe2078f0c846f5386aa2a181094c9",
  "ciphertext_b64": "iJrEVyQdLx3MVmniZ221EVVlHGMXFRsYnjRkoh1OxhVb9HcIotiOiljJXjyXKOahh1MAiJdLgAAVdBq4epEIsCtQqGDCb//Vz4RsEk/GVefBCsab5vSyXCBGWufGhErEV6PTDoVzi8sQF1admlT0CtjadnhJgRPRIpcdVkD4Q44x2LzwVanxoCa22XtEc+ohgq7Q4MpzKBinBUBsZGubLfd90VcgFH1cDF4lTOmWsoiI1Z+7xkPblIWOG3W9+v48rNFjd+0cvMhIQI6IJAF0aMfO4hM3hCveyqP1L7nM6m5J8o6Oq4bfgNq2EeZ9KYfQcdm+VyfR+IjnhtiCvd1125NeLqptuiYdWab6oR+MrQHr8l/k5jv7zfcYWJkOgRR3KzSB73j5NbZgF1l80rk6T+2hm9QH6YU+3MuvMkj9vWiOx3HFTBzo+lTwNhfppsddb7Oje1xqA/gMx6skoLi5d2By20asIbMWfK8zgjqtkn4qFy1leiG9JKc9+HNdKwIZmRRvsyti3nlYzmaVdS93VcOaMY1JUa9iiMF9Cf6h4T2wA2TJqBfGxqU9gU4YOxaf68s+pZ+uaFWH8/vFPyKKMmDAoNHF0r4UEMWU+VsWLwCBX5sOYQ53xdMWX4qyPlrRJwcg0HfUeMXmHvy3G3hpH1LCV7STq3G+RgrUtvQDCIrH1HiZxp7x8FmZ9poP0bdw6oiJViM/ifjDD3DT3qyiNc6f604n8+CJr3hVeEyTIATP4xBUY1DelYxZ1M73ytciXAknID17Ml1pWgzW9DzD38JOr+sdmtEEtQ20/n61CWpCwCq+axUZkkNakZqDmpnAOKZxGZbXSy2us77RL+nC+R2LF2W2eJ2WOp6E/Y7SfjBSg08AIHYl+vZsrHbEXb7UUl4m8v2Q07CAr6TepZKHh9VLPGrcAmE6YuKrhS9Oy7/Bx5xEjfjcliaL4slKRbi6NGIHtTNNX0WMrLusU8g48uUGnGzbKK2GYPv3NzdsXnY+A76MeLXS8TgYSaZFAy4/kg853yi3Ld11wVOj1ItSVPe49Uh0Egm73zjNFsIP+3nfttCJTu3bJDizLWdpVpV0xxb1SwMGTOZfwTD2FX22WeOmbyaNtmu7JzojCLVgXokfqC3CVJ1iDWxv/jXkymDOX/PZ3RgBQwEtiHzDwK5UkMAgKJG9xA4kRBMqRBk9pYe1vWH5UyojxenYm9lIsDbh+mzd7myke6+nRRRKMyChU+kudDFUwxOp1YzTgsVMBrUOTRJBZqdQxMLKNlGPFfOTSPYyM9tKIte+e6nLXre5Se8NcKFNnwokJo0VItNLprJ1g5VhOldLu18OkMJ8mFkLUkqLvhayIW+F/NOQDJ9i4DshzGK6LGmVFCI99nCmrYxvJQPcoxcog4iN1xpr2RuIUCBX3yowxlkCgM2yvyQ="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000412 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
