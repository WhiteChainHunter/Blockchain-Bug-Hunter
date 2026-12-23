# [BBH-2026-3-000407] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000407` |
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
| **Plaintext Commitment (`SHA-256`)** | `d56cf012ffa2d66ec74e7fb1870fbfd077ff18981e125ddb26c4d67980e6db63` |
| **Plaintext Size** | `1203` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000407",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1203,
  "plaintext_sha256": "d56cf012ffa2d66ec74e7fb1870fbfd077ff18981e125ddb26c4d67980e6db63",
  "salt_hex": "a7960e8ab1df2471a9e84a536e30067fb309412748337ec41adbd9ca71757581",
  "nonce_hex": "bf13a63937a34aeb643eaf58",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000407|2027-01-07T00:00:00Z|d56cf012ffa2d66ec74e7fb1870fbfd077ff18981e125ddb26c4d67980e6db63",
  "ciphertext_b64": "rZUCZC645jiUFtXNHQbSYR/SbSQrQxoLxURevouCkV47/xHIRkGtgpOFMDDlhwRuepwYIT8Nq3cIuUk4+U6suV0X5fjXYde4MkOFSh2Z0H7grvHjik5RoyVQaSMgVXm7BquaP7vC3vh5tF+oRCrSyXptHemuJ1veJnOqRormpNZfSb+iBh3Yi/llWb9Xvi8X+kIpibrg/B5cGS2AquiL5O92yMTJids2bBNn5piomXLepipUft07UA8xpxeu+1p49sUf+d3KpyDGUT27s/x4iJ3BtfVLAuLcZXdwRpZIVNIn4KdctcymvsHEWqGewGc0oLs51S6tyrFIURs21J4bOdQfGKF156YP60GpTFpOYESG3FuWPX/HE7c2zUGsb9lCos3H8/3/ddIUQm3Gl6FvP1AaPAFTYnwiPzwYPlBPQZqm1kXZAcrxwHJmSN7ouWQ0U7ZhP9kIBFHulZY29WsU1QfJBs5ntfo5DB9yqdgyLdTW8XqK5MEsGZrMiOuiz3VUL+oXei3TaLISD3V7X/fstOCxOP9HrzFxC+dZQHX70oyg2JJGeaXlNsFFST2tlGcaRphfuB+wHj9oP0Aqvay+F6NYw3cHWFW8gGIhcTN1hGfsMyGS8csbYrsKtKdQU9BNbebt7U/6BvoCCg3O04KwphtR5QIoISDgyADA6APA1pzjjMd2DP5w15zxsNAIaHzij2HUiFt6R0nuDKKvH/NHxqpOt3M3KGee+kasADjkPnNqGWfUf4a6TvWEy5oD88OCDgr6cgGkZNWpXXxEjqcrnS2eqeNgPNFI5NB2eVslw7z5ei6l1HhPSQ0fB79XbCW3i47rfAVdCu4AbzAIHw2sgFt83qAA3TiRUI+mNAbNS5ozg/eqZgUmNAWaCK2xUjo5nx1WT6jkJ6fWMNKzOz8a9dw3ijM7exrebsgBxVSNNUrKBwQ4g6L7NPbJWoNNk7rX1yKywIwOL/7RSmSzuBfyf/Zws6HwsIC3vrrLevLnonEmsujlRGXXLDANFDr0WzICoshQIBQfy2Wd6M76T3BfRHTqPDkUonBXrlOTTp9s7lgIqZ8dZvHRGf3pqzmynYgYnU1eTrfuujxODa+Q7+pW8h3t9Tnkdu4ZVrCG6hnRYj1GwGVAaHRq2/pxxjuvlPQtdBo+6s9j3b8a9Fp7XG4h0vzCoTbSIUQJqqVRU4KWK1VYXUibyHHyQ38SOQHRE5rloB78XhU3qKU5P/6p5FS1+7JgrYKQPbJvEA1gRZBykD1qW8iFEp+5xue4XTP88dfZ5/bJSG1nQH+ZyPfsxofU0PC40z0iWTnHhRtSyfinRuwtDNKpA+cDJinsnTQxP/yVa8smMQxlTnJk/HdAKEKpYFPmGEgPN02vLwoffg0I7cAVzbSTcjAW39BJN7vHVpnA1UpTpX654n8ipMt14+0MavX4fw/WcFXTiJFOLWTGfjMzT9GGQdP7aqDQBpIQAeLZytcXgPT9oqxrQVm2TvZe6JGrJbq9FxlGHls0Ql9Pmd7y7sUZYZj8e/9PcHm+vRfLuAD6ma5TaQaDdkxgBG4cUZz1WM6HwQfoyGOAaamcfmM1m4B9zGkoK+0L+kPSkQia1OVSwFz2bYR9TDyi8kf57OoEsQ=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000407 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
