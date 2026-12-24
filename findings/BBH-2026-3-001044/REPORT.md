# [BBH-2026-3-001044] S3 Low — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001044` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `895de7f44480a6f491e947bc72164e39c3feb40a4c88bda03f3feedfeaf930a3` |
| **Plaintext Size** | `1180` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001044",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1180,
  "plaintext_sha256": "895de7f44480a6f491e947bc72164e39c3feb40a4c88bda03f3feedfeaf930a3",
  "salt_hex": "b4b4c491c57fb698a3e2938b713f2eb2155210a1860910f7d25bbf614bdb2898",
  "nonce_hex": "e7d55da5913615c9b6a14c62",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001044|2027-01-24T00:00:00Z|895de7f44480a6f491e947bc72164e39c3feb40a4c88bda03f3feedfeaf930a3",
  "ciphertext_b64": "MuKY1WQuJ+M3+Q9l8fgJAVEWO+DQxhxCAOqWjyIFHQK0ax2mmOc5SLFbyYybmnvG1eiP3XeqHLNGFe4WWkTOjRBxG4/pHnNtYIvTO8pmoIbrWFXI4O1/e+2aQBeYtjgZ7K+dCQ4LN1BzVI2R6s1ALu8l5zXQ8bADpOC3jE5rMJj6u5qoA9XcZkXtVchRvC1r+0jTNy5S+xwD0PTtOeGYKzaITvNS2UTiSApOQuk/2RsaKUg3KkxBmbV7ZGbSmcR8Ow/DRCNMW9lhr/GHyGeI2eiyRQOxzTPEqGIdsc8Ocps7/aWJZ/V9D/M59GyXTpLiKjYYpmAolxM/hRyE5Wv6vCsi8opR3enfpT8DmakUS1LRkeH4H2VI2H0M/Z+r3TS9y5YXd03zWN6YmXPaB9LY8p2CC9+zISTy61QIiF/MVeho5M/0Xt9Y19Hq9CXN+x78UPfWLWuPC4ytpgyXkPmLd3ZMxtU/TMjU9mvs3C5Sha+XZ1vSfpa9ZzfSEdX9h8CUfpXQGbERJ/Bo73Yw8DWb+LEi5rNhdZAdjqFsoSZkls4IePT4kVQqt2UzcJffjRmeX6M1BdS7jING7Y/hvBk8zqiGKNP00m5Shf7fXiDdnNinweu8Z+P1mdTxwp0tX3XxFaJZerQUkw0qyF2uFmqmejm2odyfvdzu8TWGnX2hrNyxE278sjiwgyE8H8smwd5oMnXxtb1reWCcjG+MMY1Ey/d+6vVfTzkbPJZVnG13O8aqCw/Sf5EOAIFVCW5wqQqVk1j2Yn0e0QLS4P33EDUFwludT1ABYbzRFT3AOkT8TE7gPYz87NTzj21QjELsaX1LBeQfIfjw/jLY3MPVLZUh5jlOVyyRdQ9TBOL9b19zSvww2cgJjkWQrfnkaTiuat44Sg3iDL1UfxvxwJ+ZNAAmTHsYCc5ssLkKTSR9OBuX3dUejIAc5r3IwvxJujlqobOkgSG7ziVRYP1kWfOBbN34M8zofdoDEL8gqU34EL8yBaJ1dJW+fSFjK5K0p22StvTY94GPWjyZ7m0wAApfxnzCEvgBtu76jAVAAgUVxjKgeYTCVSKfB6/ZEKE6KRuU4ni82NTp15hEDCdnljE8u0wRzODcQsbqxqVGdVCifVN9CVk9ocS3WtA2ILPTj3sTA3+skHg6hbM3C5GoRkm48gpM+Q6wccTZEDeQG8VUoO8h0LnBYsvFLiAmUja8QA82mcdfODjf6EobG0DGqc5KyGs12fS/c0vZfgRes5ZSamC5MMqZuw2eXf3dRLiXQ4fsjPzoH16k2fZhW6jEdLm51T+D/0UEClwZ+AMHtaKHknq2G+cEb9UHIs+hGtlDFpsFlL55DjrAxWnVM4c2RMgfoOi0vxfIwWu/naNTxJsyqz1QUzwloM9xwVwgWewZXZDJYPMb5Sflv8zpf5JY0WitOqd5eUN7JTghV0Z4L4nKHsgzPvbZjhTkOXKdzzdNZztinCYAM1a7HCCmANgkZcmFmG+U5Xff+MF1WtYDM1OtQRjdu/27xjoz693W/zL7d9G3JG6Za+8Aa2bhkEYEMVC/mUig8VP6hCnoSPaLUOgL33j3gtHUeUmL8+nVdxHkG7o="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001044 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
