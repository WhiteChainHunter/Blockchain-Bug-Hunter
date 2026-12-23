# [BBH-2026-2-000518] S2 Medium — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000518` |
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
| **Plaintext Commitment (`SHA-256`)** | `31e9ead5b63f107ce06ab9ee6dcf7554e59f813089ac8c7cf0b01999ac4f1673` |
| **Plaintext Size** | `1444` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000518",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1444,
  "plaintext_sha256": "31e9ead5b63f107ce06ab9ee6dcf7554e59f813089ac8c7cf0b01999ac4f1673",
  "salt_hex": "0f62a46cbd536e268b270a5c95c70de89a8a8dfb9744ba514a6cc0ea3f45c5fa",
  "nonce_hex": "2407884bd02159aaec4857dd",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000518|2027-06-23T00:00:00Z|31e9ead5b63f107ce06ab9ee6dcf7554e59f813089ac8c7cf0b01999ac4f1673",
  "ciphertext_b64": "wn1BkbQtareR8k3yaLY5ae3wY6/BY4B/+PWa/hVUN0Ey00acnl/vSOQmNRoYOzDW3q48Ais/kVpH5tL1UbdnakJ3xEBUjVrbVn8o0PJ9c8DZ67y7PLnh8YziLdncHA6r4cDybTATs8QDUzasVf9xAJfF5zyNPe/2m4/Mth5uWWXTbO9EreykJxBaDHQxXuFIA/BE1duAytwyeDRxI4F9iFwqGIu+O6zokDbhJlxBeCIfph7ogWUO1nc9argpoFWq2XWglAk7HVuyeMXvep2DIj+Q5ktzmLgq0j77MjhGZy1vctOdCO28bBLl+ygXXWRmBr846ZKohlRdnBG0yNRxcPw9njMvDVA0OrLpAWhTaapxT2EhuPDBv2gfnepqRW/MvLjNx1oUuAmtWZGr1nCEIn7Y1T5twlykT9cIXIm1wJBzv0G/zE7aSYMHm/ieRDEQ8VlD45FX/uVmt1+QEdYCM2p3Qr6W3oCxTqu+nn0wd43nuL56c6u5f+XzfuZ8qroE2GvhnhWAzobaMzyFbLQLRhVn8jWMBxZXqhgmcIFOnt3lqF3Aq0edYnq+DCzZcyQMnGWXDPGN/k0n0sTLKdBDi/MpDPG8T4ExgpVaLlCYBNXYied3tgBezuDOlUaITAjkOz0/q8oYBX9RqmsADCD0usjtajoeNgmCXt4klbt/5VhCa3oAr3Zs0fXPCevuuE+k/oH+myNFCWavUfp9vVegHhcuvBsPpzluZUMR7d85faJ0uX81D3uSmLGdg6q2Cw5A+QhEYF2XpXlo5NOxupPoRiOaIw6ZIhRbOiE9raquO4R//KTu/hmbMplp/iKc7KL3y+vNW72YQfbpaBxTnoICdlGAIWraGhmxYOuw0ViAYeUgLjPkMRsE2k8d96HuHw1dV7fYVGs6ie8liARJI1eudFAF0Rf82+9cHFL7dncux8cRyDgW75zXqDYjEq8HtmL42v0JfbimGQ/yk6Z68IxPaVPkyh5FZrgTe8sJcAhMveugmud+yrn4uxkE+5oZZ3HpUjmn1ZgimQHGjs9sD/Aemjq9mw3JGvCjlbav/+oVugIQPhQIBXi/w8yY6ZNo8KrVQoKXx0F5JYBXpxZcAO5QElfviBsBCi7q4535WD98OIXul+TuqS+5aw/8f3MdiJL4CcKz9AcE8efehyYb00yKFvhd/ViGOWF2A//XVxF12mDmIVE/IhnlRUT09BnuiwUJ3NwOhQdTbX6HL6zNFfQ1vPDF/XnKgQm/lPCJ7xF6JacPL38EAs/NzKzDuGH/3T4FJX276NfosQsDxU0d7zPfbNBK6UkAhC8n+xV06VcBMFyTMD3+qnWzqRuwbhDERMhRMelQbNQjx+P/+CqhFXJ44x8QCKgtr0EG8mE3HWM7Ye5uwnQyVqsMvhDs1zGP7QrJ0WU0JM8hn7cxpFHOzQVJfEGZoJDG84tpKoQCosEs5f+1mFJRh128MexEhj9vcMfYO6CTxoSoJ5XWRiqJ4UZfRyf65MVi4IEHjiuaLrTf+sKpAaEJBsoTIv7yDy1XUsbsTnyxy1AX9NVh54V/XrOptz6EeWbUgGvpaie3XTWgTsHJOPfu5GhTW9N3IW3r3JNkJ1rB+LKpFt17cmAmJOebLQBmrxiOn6p4v/oF3/Pt+egcgQ4DB5GemA6a36C7qlOYSYILY2VYN0WbHaBXubQorORfgF63foWJX2yFUPAggWt+3j0gCqia4DGO9Ma7GOvoySQAQB+IJl5kH76mKJwO5XdhUtgElxVSEyl/0qAEpHHpUWbuwjJ+0mMmoRG+HOvan4Y9Sqe5ZkYE0NdwwCm/wpYe6grZidsJsjLpSwRDbPx+yL1yaJE5Ip5zTDvqkTnySMTqgS8IYtytNKK9XsZVtnX4T98YBaBYmQXXk+rfO4kzgXDgb6EYokZVplhnaiBT5LrO5CwaOH7Lc8v+Qu3VAarseYc="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000518 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
