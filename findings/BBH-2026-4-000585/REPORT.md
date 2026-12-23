# [BBH-2026-4-000585] S4 Info — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000585` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `25d4300f1785c85adee43355b84ff400c5f4804cb199976c7026f19e02f13ff9` |
| **Plaintext Size** | `1157` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000585",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1157,
  "plaintext_sha256": "25d4300f1785c85adee43355b84ff400c5f4804cb199976c7026f19e02f13ff9",
  "salt_hex": "1d907143df313f02606364f477571686bb28e4dbbc80a5568a56726e3b9a7a5b",
  "nonce_hex": "32e3c0573df678511395b4b9",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000585|2027-06-23T00:00:00Z|25d4300f1785c85adee43355b84ff400c5f4804cb199976c7026f19e02f13ff9",
  "ciphertext_b64": "VLyd/38PHW2MYpIALKADA/TqJB7/Vg5jdg4hQSVg4LsuUGx3yamiyDiGbtIbnVPZnRjZdLxxt/a8wbDTUOy7ILf+flk3pbY0YVpwxOvy7Q5xUTaiErj6Z5wY5JpWw5lPdhvVAHrYmgqm7SZAr0YQDnzRQh/K/WXxANhFHF0tDc0K3lO4UaLNwi0yX5ENDcwQpoHI4I9Q5o/qB3cms1RWItHgifI5JikGpB9PX5LibSYMnQAE78/1Ivcu+2MQPeGYXhI7wQRpGpxOenb7j1bZy2tkWp/ba7oT41MMjIyBXE/m/TfYYiOSOUaqn2AxYbdqDzVgZc982VJhtGsXA7PTGS1dGjWxhc67xS1iZjHW2LxEw8QRGU4QYB4VPRNMuv2BTgSE3m2Zjw16WQbP6Eeis8h+pFKspUybTeLUPCKaq/TDyHfD7P/CT+Rh7oH/UXUVZkJVDTJ7jxWAClsUq9Fq7xvyrjiMzm3MSJ0rIqcgy2TU1DQ6X56XTAxA4E9O90T5Df0cMI0gGI7Pkx/BtwZEeR82qrOmasyjA4bZDf+ekYwkkvNHhgX74QMrJ183tO9fGQluftKN/iHJHz70xoz4O0hEHh90N1ZKiec5vqk7kpnz+acqA3/Q51J2Rex4XEFuK94ezvTHUiwc6nFJZ7o3ToN+Iu6p1kAx+BCYOBxtHEw5B7E03/1459JPEHbfEIxHJ3oelB1NvDv55vl47R4G37ZNF9osRIzPzABVNscOKHZ0p9y2Aoz8rJ0Jiv7qL+8glBOY85aIFxeKZpjWKcKIroruH+4z7xCIpIXN7eFKEvKcYkyoYt0tuOKJsBlP5xnHWJYgNEH5LaPgXMEGHKEsxKXw76auYG3+Ch/xxVs54l/ICUdt5IvH6hx/Y99Yf466NkK1RkSwqEAbAd91eKzGO2FPwMB0xSOpMJUbH7wLXC5ghUQgtRwsfuACTySZ0GvVFtH4lDYGK8RHJTTGqU4z5hIP14ZOLRqaCFU7KK7+i8Kn9xLadKjAis7DPlm8K5fWKL2wttl9Cb4SM6kI24lgUMwfycWp7NOCtW4mDsR/eYxfJeFJow7aBGq714OLl5yfFh9vWDtywOt8QY2LOFCFBfJ9kq75hxzaoDxdPB3AKlpSwlSFtCjlr3ZxW5Q6UTd6zEoLnX6R7QZ0dQhl0gci7fdxqReKwK24cCBGKBhIkzuIFHdeJ8VxKHSmz8Fm7oEab9BnOnxDAx0LSVoTtZOuf3qctSKtiZZsypncxWxhWUEpZMNuI1VX/L3SGOtVmb3PoAPhX3IUUdUvq0GJDglHGv3Ig9kkjfIQCYwJr/7NKgIsGPRIEfd4/GXj6WpPEOP+zaDkXZqMrPYFc8/QY4PXmMm5JXZWn4qc+fiLZ9roTjfy1ec0imzp32nAzddhAKcS6IavqWOkbrDuus7/xbdgknzjrMTnCRm1Yxjd7irIpGJE+8oX8Otr0g7/dnweLWfyThF0CGn1XXdxW4ZJcOiZdPxfhDYW/RYKy7Xsl+Iim42qumrjT4Mc/2KsD3iy3SsUgkHije3+ffnnAtyCLdgfrL9xrt4O"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000585 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
