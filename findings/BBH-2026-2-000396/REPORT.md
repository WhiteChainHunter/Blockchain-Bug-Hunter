# [BBH-2026-2-000396] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000396` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `5e1ff304ea3bb16cdb67e8624b4000e93da1e843115ae68925241cdef98cec75` |
| **Plaintext Size** | `1336` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000396",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1336,
  "plaintext_sha256": "5e1ff304ea3bb16cdb67e8624b4000e93da1e843115ae68925241cdef98cec75",
  "salt_hex": "f43ef43724bee88d092a536c46d7f2e9c0ebea4580541549d86c3b29303f20cb",
  "nonce_hex": "5f417beee775e98a8b2c603b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000396|2027-06-23T00:00:00Z|5e1ff304ea3bb16cdb67e8624b4000e93da1e843115ae68925241cdef98cec75",
  "ciphertext_b64": "fR1xve2Xpl12LYagLk/jpYEp99q8Zd68wdBOErV79KBSXiqmfDScGovP0j4sdWzRrwDMRxqDz0dIajr10OIMnIlg7YmYRZPgXBlLlJl5Wt2khvQ3NSjsghlxScU+fE7x+OtXZoPIP452Te6kFFR176C4p9tqhBpN514Wp9Y/aWOaF4PE6RkN+u15jq/bOmqN7+reN2BGcyVexOy3wKGIQU4rtOrp84e8HnePO4BUk7w07w0rdzUdlNzSCODl6STTUtiS8TiZWZ5z37JAUHZ/z9QoV/DiZjY0Rb73F+091SAHCqWslTlsgCzjATyc/WXlW3K2k8qyjlE8CdS7ihHO4shwd8KCdAqyiGOv8faaPiaPJP8QUyPSNU0P+nCH+U95xC8+Y4ftqn+dHZ5qIFxcgVQJUb3EaFEbRuPh/dJ8x5vCVTL+VoC4HT3E1RqHuiJk26Y8ggVfkHpoFxKus6WbrMAV/yUVe5OC/h47GH2KtcbWEHYNnqsT0LTAgeaP/bRbGAzjTgcsRXEx0ERLJ4BNAiCt+calhfKNFdah1ijNzHhPsY2DWPtwNzhwE3f7GppFSDIcuG+x/k2kl3yiYsliavfn5maivDhfvAPdOmxVUrUI/Ze9v88Xsf6iXBGuZr3mBY2fdULfNWRvM071cOCemqZp2Q1Of6Alke6669GmYzM/bCmv/LoWuAjfqfuM/qwDsEW2QgJUUbQFoonfXa9Y+bt1I3wz+Hm4v0qbW0xiXyGgptIm8OHjfSzGcooI/as8/asDmDyIOVtDq0B28XGvSxtws2upc59989Iuntrwpq2MZZXw9PuVbIQmOcDMBwm5jva9mNukMQj+JkDgnhd3z3HyCc8LyGqkHsemzqE2nJkJFuHP8deM5qUSpMh+GjlSZL5yn0PK80z5IkftAAelJJl5DWcdjNBv1NcfIHxZAsXwT60x2tA/nuTj75iXmJ+Bp66iSFHyR1R2YKj1rhG2h7sI7suhGp5TCJmBCEMy3ibRzX8IbLWUbEAnMNJNDW8Wdq7KbX9zXdwdkZ9YS6kiFi8wJ5jm0z/WRTQrgiFMrxb3PlHs+Ue9/LZVFjVWXUNkrMW2vNFo0elehvnD4RowQbJ7zaSp4sFqIIeOD8M3rLA+DGmdFYQBQUOO3RNcXmTIBDwaJUiMTqN2EW3D+jS26Q7qpw8n10LcVCWP6WoJS1ZMou2yvqAOPx6L2KjBuxmUDPQMmHUI8yOgNvEfX9c5W1C4EDiObeSSBgA5Is6FoWfMOuphQUcw9y0VNo6WjC0BP0phUON4JvTcN6gcJ+cVT4kFBuccgL3U0YtXX1lBYI36exZ6wvVLvIqCF+K2hJFlo1sBh6y6jZdAzw7c6fhPTFdl1UV/5g6Y50ck5OJFd+3eDg5epxKN3Kh2dd0LfdXCTBzacDTxPGMYv/+fjyS6nkVzY/XnoJCd3Uor7lOegpM1DjwkQ7zWb75ikRGNX6WSvZzFD+SrJucpXF5QaMM7DTMAQtFds7k+N7UuZH7u33Dc6cF2Cuy+kM/mCQacJvS2QXbmrchN9tdI02+DcVGjHvigomt9Qg/Cn4eOOOyjYZQtxhIc3muGAolQUpPYLSDYqBf2fFrFOdoN2B3fg+IoAbzMLlG+4gGRhC76UiDBykux1WvfMlFHg9F55GxcErSj4oQc93zYBcaxv9SKzcoU2tBi1s6blmx0/qQi6zN0XUJQ5jVSV9Oxolx1oqsWqZma5VyZ9yPuihdhs4+g2DfFtkhh0j5Xmvs3/J0tYHc0dknbJyQzknu2H2u1lefegGezCcrHrCm/ZJY="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000396 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
