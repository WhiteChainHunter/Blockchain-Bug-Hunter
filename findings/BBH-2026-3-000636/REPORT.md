# [BBH-2026-3-000636] S3 Low — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000636` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2acf41172b6bf58c9c721af2ac5b5a64e065d90b6e7b8e275f370dd1d226b1de` |
| **Plaintext Size** | `1324` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000636",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1324,
  "plaintext_sha256": "2acf41172b6bf58c9c721af2ac5b5a64e065d90b6e7b8e275f370dd1d226b1de",
  "salt_hex": "1684f4e38b3436fee37025ccbbc62afa75a96855d92b29f1adc14ee884134a29",
  "nonce_hex": "e4c232a65df114e92f175c6c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000636|2027-06-23T00:00:00Z|2acf41172b6bf58c9c721af2ac5b5a64e065d90b6e7b8e275f370dd1d226b1de",
  "ciphertext_b64": "Dz1qwtPUfxONctQ4V45icT7JsT4FCv0ze8yxnVSwoL9IP+GsIq64xe+TTy9n/k2JO2ckBDKwDsz5sjwGwiyEvOuHL2Honb7xAV7r0hPQaBweVwITplDAPcWIPq2UkxPwut9WuhBp3TRrxFtR3GrNmnTYf14LVFFFw2pUsAwRYeibPRg95P+AJcOoe9rCCkewDdn1W2uZKDxXiCPeO5HZQE09bRWCuHtV26Qr9TXIJ6Ge2i0PPNOa0eHGhnsA3McUazWCS+BMV+8iIj6I7MYee7i1a0AyV5Tw1KbuPPH5jZwOAXtCn3ZfslgB3/BJ74pWSK8pbWol1AO8tsUilqKKTawiCcbCZsm0IqXZ5rFLZacKnHfF4qF1P1f+zFdLpv300hVpYrCbDPuCZKAZQZCFrDocoJF+yd4u5U7EiaYnpIfXzaWgQYLU0+9ScJfR24kPfRffqBP9DhbWnWW1JOcARhOqFOmIX1KXtLI5N62NeRI3DxXvKqFYan8HSxGiOC+DMn6TJqUnllUM4autv82a09vcDMVenQDFT651IE5+VhzF/HEHQvaGSczNnkSIezszFLS6s8+M5NWZZY5DmG3a43BEJzI7etLtfmIz9oD+/KTPhpEXA0Ua+erakEJZUvj377WC7xmoildaHac7aExG5fNO56fh4fou24mtDYkbn5vPBlr2cOXf1gP1/kBJ7ErlzFis47lh0rp6uDOzCzUwHZTqdX+ONcjet+eKJnAvwr0FB3upDoeuk5vU8uY3q5UnFSimRwhMQDjfQJ0Sm/nFAWspNxldcHX2jyGJ8VKdst3USQJ5YJXFM2D3n/oPih3RI1Bignu126pR5mnrWYspaGQTTM3LO+Z5Yaqr4bFh8cI7JtBCxg0RqSjZcC6Q7fERWWawMaAPpjEta2ZOLSKIts+GmrYlHIkXVLOBkmUc1NeD4l++qbNFJzXgUNDgNRkn8+dc1PLTgW3DgFuccBUFD189qHzA9PTjTr4LRvV23KfuRu8d64SVVKjYeU18lcT0Up7I21Y+wvK/atHwudsQLy1gZ13PwwPok4SHoJ9zMXH1qAwi57h+sYONqeeSBULPHRKY9zPKK35P8ZMYR0QcrBRs/q9KsBkLQZfP/W+HpN6YGW1P0pv5PW8zvpVUxxzU/ym7E4BVeXAnGGNBV8b2GgMuLv8dlETCBlMS/M34BCIffrgzjWkJpkaB4qLbRry7KIdsSyN4N+egPnw6e7bZjZ6Zje4yFbFEpYMqCLNeuF10SOqKm5wXFqEfMViLoPm+t+tbHxZMd+m6hayzofMyRf0dVc4Auv+aFa6j0iZRoIRy1ex42LqYA0BC5KXzSo6VGP3RC1BdPPbOXcxKePL1ZgRwhTpx3CVot1I/mCEuKLVmXpY5U85bOfn/iEOQ/o8YGJMCvgMqYgFWdbuJ7QCM3x5TSbgDWP0mFwQVYlvPViVCgd7CAE8xP1ZWe0Trn9Ht/Sluxz3YUIFUgSu/t4xtPXnvyolMMAxtoL+6DMr8NthFamOOBK7quGSx7NpdYTuYTZKbF3UOi6bXKC+/Xo/ZuSDJU+n/nETUmQNwYFo2BPNky/v14xCzzHqKCgTzIQvR5vQURMx6kxYuF/5RtOOI7AmjeIdW2QeNTMrkcDLAwFkkW2AlR8jdC+bNvt1mXShuBgIXlleIbjnyDiVqNNCmvA7hzFxq+Q/ChTBVNOK2dHGivkoRPZ98DmsoVTY3YSkYG/o+JkI5En5pF2c/3w+E7jGh2jk8ABJr04XIdwWioCjYyM/MENj5bAPa2k8="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000636 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
