# [BBH-2026-3-000410] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000410` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `699361c9dab4fe007a3c0e73ddc8a4186be3de6405d40ebe486223142e06538a` |
| **Plaintext Size** | `1064` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000410",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1064,
  "plaintext_sha256": "699361c9dab4fe007a3c0e73ddc8a4186be3de6405d40ebe486223142e06538a",
  "salt_hex": "f096083b1c4a035d964a1908483f133276c7d378b69344bb9936fdb6c29b731b",
  "nonce_hex": "0bc024406d63099195c5726c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000410|2027-01-07T00:00:00Z|699361c9dab4fe007a3c0e73ddc8a4186be3de6405d40ebe486223142e06538a",
  "ciphertext_b64": "XqGTv6UnC6zIxIQagfxWySWqzbo3MBF1Y8f6USiX6rAoKzffJP5DspMmKgwXQkDJ7PVVRfmX+1Q7Lkxl7cLaH/ErV6hiZ6AUuTpipXItpoyEGcPDzQ9A2ycLm/vPDxKhK0VU0qOHNHe+VJ37dXcZqJE0oyY6KBeg5k3Cn4MsIHdVKii7GACIRZN1+64+fjBoOGy8b/7GCBC9q6pMWkrSb7utSgZbPjMaXwGdooyInSEfb17E3WSw7ZplM2lcLoIaVSw4OV7icWs4UDfhZ4gdxZC98VW8n0OsQgYXJG5oTWEntVcxrpLN55pD4D2ag3FjhuXpGdV1HKmp0RgxlZPe+29XUhtrV+v5++GapAys8fXEQrL2T1gmo0o3rjsecF/oOs36VCWctbaXGYhE666sDWVCvcq7fk/j3qYdFing2Pzq1zmxY6J7jLvZcTiVS61qVTrjguupY4gCUIryUs4FPLwOfiF5I3WLJ341eElvy9HxIpVzeLpY1a52nhP5bVCQNpgeDLihvvEJ8tDcqVmD5+AxrI1wfVu52So4swnyAh0Q+CVPJ4d4qTn2M4bq0Jkk9pd51XFsAzab7EWVOUbVyTEPnsO42xHCk9avba+QDtu6mQMNKI7ZtrnRE2zlc+w5E5PiD/yUYqzTwVxhaMfiMz9jNSbh418LLCcxx0CfSZdgy7qxP1uFdSGXLZiNhTHea36ot9V7mGK5Dllu4GDgb3wVSez1oKjfM3Dzh78IfYpqXH93Yvm9jlQ4LlE7/bJ3f2hKwY63GfcQ3hJOukJ8SgYuNboAPKEOcL10ojlUfrg+o8aeAzkCzPGYoJ+YtXaNleGxDhppzqUXKyTLGToqW3exHtW+AavptoPshG8PNT8ewwgjHbRZlM/940Zri/ntaq7vQFEr+8gjskP5M4Iobh68hgLpE/Ir0qJvMHPj4gxZ7rrRyEGT+SDrGKZwhuHRFHMukMOfhZpvIYEXDVjL0B3WOjDKl4H02nrH/GC9oYA15O48uD0lc1BpCZDolsDsNEEnSrdAIcIaUyTNiz0rfGRe53/wTjc5PZ/VyzjLd/8j+qWadBzLoR8quKoEQf5rQFgDdQ3LX/UxM++jZd75wOWvXE8wRR2lPexo/OwJGO2pWz0pKgiQOFqueXLk/2Qp6+p9bbqJG6h3oMGq0PdukPwwGqDKPYhYmhxueDlLochH/0EJWrRMbRjIoKPjx8XTbjUmtBqqrG0SEUHEe0lbn538DHicJdGAyEDAjRJAZmaxmr6U1i/cbLjdv2t8dTcujR9JaNCTb9UCQffyPwXcTSofF4c+PtSGMcRsoYfS35l8VkskkN0zNLuX78pgqUJBaZaJ770a/Ezi6TGs7ulTuDS6bAhSK/rkcwnTtayVoB5xwjwpDKNAenNr7pz/Hji5gNJqaILzNlGREiKtiG5uZYUZFO7oGyzq"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000410 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
