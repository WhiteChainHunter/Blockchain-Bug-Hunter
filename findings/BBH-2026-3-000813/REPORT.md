# [BBH-2026-3-000813] S3 Low — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000813` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [rime-network/rime](https://github.com/rime-network/rime) |
| **Pinned Commit** | `2a8a98fe473353b1772b3ceeb7b7d9b3a1fbadf5` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `RIME-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `9b42fc9c973d055659b6030822d0a0435ed083ace301bb73a2d53f158fdb61a9` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5abe317bd67a4efa48a8ca7f18747485d52ed9cf0f8b307459ad3f981ad3d9ec` |
| **Plaintext Size** | `1347` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000813",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1347,
  "plaintext_sha256": "5abe317bd67a4efa48a8ca7f18747485d52ed9cf0f8b307459ad3f981ad3d9ec",
  "salt_hex": "efd5a03eddf07fb7281ecdd7aca7a224fac7c892f15bc5b6cad27e822896893f",
  "nonce_hex": "b21f0a5d466c0dea479f5fa2",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000813|2027-01-07T00:00:00Z|5abe317bd67a4efa48a8ca7f18747485d52ed9cf0f8b307459ad3f981ad3d9ec",
  "ciphertext_b64": "+zY2/uPPJoEpd86d0+/4sCoiJYRJd98gVm04OtqImfrCjNaBMMdLGtomWofyu+68/+UK5poXxlTh2AOcSHeft2KqI8ngXAcnEE26zMXLelbCZBceRdobe+licikDpQvf0lWq51i1kxoFsgsHH5A533+IRD4ClWeiD3I9kTQ5XEx/iEAYpN5Oq1imYiqeKqrZfA5W1kc2ebiBghJ/em9dD/y55U8fpWO2uxwLwXyDUr0VjRzv7b0VpUye8wQmegRU1I1cSoAkNasasV4zN2BMTgpaevdEm898IHwUgFIHlgruB+s3b5bV9zqgMgjk+NRE4UITv4kiYsgLW9A1Xn8zUWyKQ5UfrbCYunddL4uOy2KqscSEMQ4SCgq3RRs6QwyV+SlP/g6Z+xenfLc/5LpRTyO3xSeWHqPYOayeI/DJn/wsS4ECmFBsp/6y3RkEGXC3KC7KIfJeGTUoiC1+7Csr1lkLfGelA40lcJESRP3ke9ha8LCSkX+MuizynS8dN3mEclAQeERwHwC2RpxeNory8MU/Q/A7xs9lCLUIrUypfjq8catfC0dcBHdp9cDDqEFiotJ/L98OZo4X4HZr/V0D08IcLaGpmTZJtTXvq5f1KUX7Qi5pLdX0Whw03dNvbLi5BhbPdSvt1jxGYjftt7PB286OMzHtu9s9knOQYX+Kx6ZD+3Zz5FvJn+3uehGHCEUQyRk/pMz4waUD2PKXzax5L+OYBaR+C3ESd+Mx2c92Gm/ryPqK1NU1x9uCV0w+EO/6Bpf1SmP73evTMRhacEn/HB8H6B5l63Ad7b4l4o/zLlNjAtOd6Nm+M0MYLmFp/W9vzZlUpUVBDy4b3k8LG+oJQJDeXxBZxIf2Ygy7zSRDm/S9ccIObIHYSiBL2UONljf5Jy7c8KBSjOdzDVmSifbY7gaNL3fu2W2zc9aQeL/NsbaX9fOH34EPLI3Wsc1eiaoumfJpawUh3q/xnQeFydi6HwlMiJUn4j5R9l6IizMZ5EHUlksST13DzKjylnX2miIBDES6HQV4+WJ9fQzjq6c8fNQjHrzhRw2s5E6kpoPYF2o4D8im9OXH7a0l6Wr8UAPim0D0xgBmTEFHCoNM4M63slDXUoZJjeI4HB5U/hsavqLoqHi9INPKIM0cGX241bt/QQiUD+rTOewAWqe3CllERLqTgAe21hES78j77tT5JthIG/9E7j/tnJc/vjZySNFx9Z1OE3MA6RwPWT2zeJ2sTgKWe9JdkWODLvvpGkGmQ/rp4aaLPiqfQcsWF9+zgZAYp5ll+FYciLzqh7Jpjq65uor+4eRAUuROw8MJfV/P7zrlRIM8scqY+iwQK/SMePwsGGBmX++LtKAzMldBfee8RLijEiZ6a5Bj23+LdZHrB4km64Imo/UJPVbjHQ4dk3+72Fcz4JqGumbnLNNO04GDMgjrlZyBcwkx8X+eJ1EWnEBJU522jHrrDUq+nrRbv6WBovfMddDo92L/imrkTZYsKE0vbMUD/SDA5Qq2ekzBZEhs6CR7KoPJVJJ8r/ao4G/vP7U+7ufRS81g6DtBNSPVgI8WzpIuiz+yRBO1zKo5jvd3bfzEALY8LBAqW9upXaiqsDx5/pIKGIfnWfv4F5ohi698CwuXWidDzY7y8TbnjMcUsgfxzLvfeO32PJ06Cy12wc7lDfG/mxgjftpyEWqbQBihM37HHMMQXUZCNkF7EC/sd7/fZdO6yTjxIZoljNYYh1TUYU1Zs1ndpsvmLajRabgUzXq1TaRZEyB+++c0xxwxE2xCn7ZKz+jpz/jRqTe9jfie/Ett14ePgxsZm7N8sO/NAQ=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000813 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
