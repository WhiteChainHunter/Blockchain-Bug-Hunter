# [BBH-2026-3-000408] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000408` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`49cd4145`](https://github.com/nervosnetwork/ckb/commit/49cd4145c4ade9ecf66b9f8a453a465cd2f33eec)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f32aedd695440c426aad8340eebc407313e3cb4f001d4a211dbdd61b0f1d4198` |
| **Plaintext Size** | `1057` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000408",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1057,
  "plaintext_sha256": "f32aedd695440c426aad8340eebc407313e3cb4f001d4a211dbdd61b0f1d4198",
  "salt_hex": "e210e11df70e4635720d83f7373c867f4b2ca851d27c2e05e5995801cf5c153f",
  "nonce_hex": "301d7c5b6aa19340d5257a43",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000408|2027-01-07T00:00:00Z|f32aedd695440c426aad8340eebc407313e3cb4f001d4a211dbdd61b0f1d4198",
  "ciphertext_b64": "ngBA4cUaNWpvSwuvCiplX4NxN6ggJj6dBWOFr39dYLkIC7v+McAwOfQmTmVkAzJmdARp9KmqIxGombnvdjlsQX5PFHFBuDfetOh0/uzd/RqIX/3Z5E5t+KHEqsUES0r8VMgfurfC0CBwCkLPScxROUZFO5vTWwsFOPxpAwRtfDMT6ZDZxORfByA+xW7ORlPndNs/ofYOczpC32ULQi09guaTrPYkfYsAUhIz7C7UP+WxVk0h2P+maybJLEVwGqH0y7fKdrOw5QnZRcj4FD7FIap/t5THhIb2B7uqeDzKhZ6nYcXyUJxbpe+Ut4GUUuX7VGNYVX9P1MijhDaGFJ+UH/EzdjBEohx6QnhuqosNxti6hJuLfEEWUt+84CfUXPpoGEnhhP8TAyh9LBitJX6sp54RoyjkIV0bbSHoSoFyT8iXQxj0ZC+5FC7QVqHsShmhoUEOWzFlz3ErAeOG74YpCMX2xNbkrVA/ZRVn2PloGZ1PYPIPynsHPElH79BiUkehj1YHwJUB4qkssVyVBVpycoEJO8amAkDdsRZFXW/qnRphEW9nPKqcg1D1hdwBvsXLkuS3h7FnjTBHu6tb0SLsgyNd1GcjIlylZ7zQJsxXnDEpDZfWtjdbm+4hkHoMGa9Cd6pdNIDUhr8CGbPglhQuznZ+4Lej2dS43yyvWsJzRZF0nJY7m+YCa4cMmbBxV8Mi0BwomhIIyAMO7yexbooX/KV84kfKso/DTb8FiRYIuHjTusezBvPYTykRQb70MySPElR7cacHcI9lhxxRAQ8N78Sg+1bUVi5TD19VIHIR91CVzohX0jzgQTmvyk8gr5mAY3SGoytPhep1BCmJGvfQOg+9KmR5dALXm2arxNaJRUkqFHHqCO1ys32vxRcu2T7PmEbNDRk5JS47YnFvY0lmztV3FSg6M/OzY+QbDC96AN4TeRkjCld6z+poLjzw+UaDwZI9hSlgv56NGaf4QsjXiLGVKnbZaCTdLl3yR57viO52qMHj2y+J9P6sGOIgjjYnwcnWTcIvB3+FFyoKtAETZqQA2x91cjOqn0Is3wU7zGJrVPibSkITARKCPmj8+iFjAtJHmTx+mHR0zqqPKF2cBCLCaMCJboLqSizjj3jnvvOot/QyZ0vyuP6HJeWxijfCsdtbGd20i2DkSxfY1xMZKy5hdbSu3sFzOw1oQbRTOFcXPjzeTo7C1h8s7dacxiJkPVGEqitXW7MzAbOssHTl4EmsW+/Fu6GJ8ccGXDmS9QxQyEYWgyEGo2Ox0WnzSA96rh8egSq0aNThfyYgAN8j4lcDjmCXocsWDtVHGlQJ+0PKIgWsHhsHznFFJBZMXrrKFwVLO2tOC/eD9Uphd9k+aKbaS1Rkc1cTn6uu6LR0Cz9pBoe4OWW6zcNQQn5y/uVQSiUUAu2NA5Bc9BJLQKnLffo="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000408 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
