# [BBH-2026-3-000747] S3 Low — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000747` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d0de4f53cd88572da12a8c037df4db0e87f09fdd2ccbcc989ce6c90f15deb290` |
| **Plaintext Size** | `1216` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000747",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1216,
  "plaintext_sha256": "d0de4f53cd88572da12a8c037df4db0e87f09fdd2ccbcc989ce6c90f15deb290",
  "salt_hex": "1cdb983870fd73f866d5ca08a7dd119c181aa2196c602882ded44fd2359dcd1b",
  "nonce_hex": "0fc1040dc0ade77c74f32ae7",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000747|2027-01-07T00:00:00Z|d0de4f53cd88572da12a8c037df4db0e87f09fdd2ccbcc989ce6c90f15deb290",
  "ciphertext_b64": "b07uL0ulvb5/7bDYw1gyVNOrSdGS+kmdB9pZj0y8UsSVpDJC9ryA3QO3fAUnF3rSN76crg+GsLSIoTEwXTsfVHckJ5BJBTWaI2lq4bF5nygvulS0s08QHriMI94pRoCbp85i8XeMrJtlzT+f5pzGuVL7gPwPkFzmvi1NTuADqFPU3rzaNWvnskCPutf91prbG4OirX40B1dJUtEgQ7Tv1nBIku+wmaokBrvVeE2u6M/NyEZsX7J7BJNNEVfzuBb6cS9QVpB+eoR0h5izALc6rMitE6K3eEPtblNPA0Hv05awe6NtWfPaQ5Fcll+t3gYpfYh6sS6rqHKUBd0tbPvzZC7ggSP55BSjPBEio1rPQBajrr1Z0mzpoSMcCV9zu4amR6Ao2/LIJj4P2j2SmYU/ic4mzh9rKGNySP1pBpg7Z5+ncWpSHH8ON+mD+TN//r5nsj6kqkWknpQ2mYwMKHuY55HvhIMtCrNw5IuNUxftOJv0EOcNRt83ucxEL2t7mHf4719kx1NlW3FhK9VANhdfbfy12gzxL39prBDelI10PqV2hXASsNbpoktQiDiun0qIIn8jN0U8x/WLFDMJQSQrj8JM70f/dwGkvTKkHwyPf3cOT0n/cbdGPK7NVI0a2xCGGhXovHrCac3wTmCYOPYwJ24bZZdX3LuAtCnTOe8PokUoWIJtOWoGud3Wrsc/DT3BOqTl5jRDxeb4UTzzYzAqy9dBckCM8Xv3ut6QXMQWZKzHKvcEKtPtXf12OA7MqI3as+it45KE+y5Z2IodsfKr3UAiuKDMwHOzxWEiO4dl+FczV+XpR7EyoeY61Q9+WlPAyUBCv7jyvK/ZT0Y/ZiSpZdXQ1WTYTiXo9wFNj0T7TpHcKXyYxKFZrtnrQkUQsDr0vlS3hpWxhnuBVYbrqMeRUDkQhz5Uz9n6smxOpRgaa8gl66oI6Hz98/LvsGF+/rKx/rRIkroDFRc4ZKvw8G1+vkJzR/I0xZMjCOhB2hfx0rfgULu8ZbspG9v7zqheyYrLVGEnOkP4LQkz/1Eah9skaHHHdim0Xy5TGY8woXoUjvlUtfk2r0grQTKj+ZZaVozd9JoZcZF/4WpAT71JHy15jULsqhqmp9lW2nVnwWLUN8Z/SEzlfF9v3WymkbaKMzaMuzOiMEC6nHTkSvJMPdccpAvkBldmLM/DXY1hy//QRLOiO5U6xuRKTkdCaKnaRHiSVGmT3ctWPC+MFqI4l6u7yjb0tBTX+ac1Ctk9LddBNr5/6tBAsHjEppOr8z0LfOq43qwJozUea3Vc5/kkmZYhwFbUg1x4L4iaI11Q6M+Eyy+x/RmhUibsjUy4+/G3sVUU91lDchM+WjjKp8aPXYkrnwuIzDt2mvF+G+MEKGH09oKEhyCxkV87CVMHLhf3702zxHA+Yh/vHJeebYr1ADIB7UIueTELC6u9N+Ym+pwbtj2QT+i3LDrqAA9rGs1EQ4czPNErETTFCZeZmT1ioEZG+gZfSbdcPJN5xk3wkfzLpJVwmPN6184OQDVUjbNLtwVxIxqcBhpyKwffekL6emh3FvVU7NhnYFoZFYTVXHLLMNgG7GlBvArc3d7NDoC+vNn8dvSLfm57CXXjWhvriaPMdK/103h+mJFn7vR0kyrtwHQ="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000747 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
