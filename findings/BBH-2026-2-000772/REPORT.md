# [BBH-2026-2-000772] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000772` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BNT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `29f95fa12976c9f24e3362da233ae9fffa08aacfe61a31bb1e574b148e105278` |
| **Plaintext Size** | `1293` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000772",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1293,
  "plaintext_sha256": "29f95fa12976c9f24e3362da233ae9fffa08aacfe61a31bb1e574b148e105278",
  "salt_hex": "fbacac36ca393c3373aebce96eebbc4d31bc6a4132ec45ecad6ad75329e6ab3f",
  "nonce_hex": "15848f55f3e28a06562b8a9d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000772|2027-01-07T00:00:00Z|29f95fa12976c9f24e3362da233ae9fffa08aacfe61a31bb1e574b148e105278",
  "ciphertext_b64": "Z1Mp4bPqo5dU8d2o49Cxi5VadsXnMJb2zX92g8THdHlpc2XH9aFMqzeSm96rq+ZuN8mAlMrvFqnayNdEhAlMtyNp2FAqt+OjeiDPlSeNikGqD+OtWtDlKPf+0CXHF9QeEx6D8cX00Weu3lhSDCLvasugplUMa0KEQmzu7Dw06SAfarqvRYgfrzgvl9S1freAhVM9GAljx+19VL68YCU0+PsFVexRIHEbXb2mQwi09JK3gnsFubcCQ2zbovXZRoJE7TzNG0agZcUVp3Velq6rXzZj5V9oZX6cR1rYdfaMZidVlzKywAifRbEUiV3LXui10+q8pLnn1sZ5DcT2DaaCqyZXVXhrz1BqyyzNZXA2Yes0lcyPoSSfE9VLWyF3jyCZFEZKKvzGkUw839dpcb9pCBvMgpcJ0a167lS+3R/34baZLiLMaJc0AN0j/EXVnc3jjCsMM2rdZBIQdBIv6JauRdnxcl+v6coe89wRTSticXywrac7xfS0UIgSHAsRpIrmUL6zZrSEnnhAV69Tu/4SCRynAmjd+tIauQwSsQtE0DyjCiZkrO3bAG/0fR9TvhWkD7D15lWfIlKTSoNvLKopEiDLLVENto4Tnm4hBH0MG7w2jfbiPHpoKgQvxw7wc16cLt+WUbdBwP35XYdW6aVx55R9+Fia+mU74OJ70bOztiA4PvrL3oXnLkr9Oyu2EatxtgYOevTqkAGzloW3w1v4Y8bz6we+3Pdmb4FR0vazUJk6SDSz4f+OmYH2n4vyDL8BujKz47+/UP9gc73cEo2HtuCm3ftoAgRnhcmDbWJUg5OuVww0M7GfVz7aegIrZlD6rnfflWp1aQL0NJVPSF9xrYFQ0ipTj27DJktqGqddDrlTnbYtIh9wot+eorsVCGMga5SZjgCC0JE1Mf6j/WqrjBJtWr+5CBCYqDXKxdCEXOv77J5HQ0MgerO5lckbgJ+wXJ/Fc5PLXi5u6kwycS4FwH3UliCzp1f6nPzUKpe07/273HYV1v40KvWXZcLE6TyXRpkcHFfAPrhCx1uqHOWPWxhm/bVvtzaPdZ5Anv/on6x0WO1NdKAP8VzlasifOpE7ILMTflNGVHfSH+IZYbXPFfa2Q4T9Bg+DoqoOiFw0ibGRKbojKePQg7JRoWheb3IRafY1ZSPqQiGhfBndnBlylDxF3h0nijM2OMirZ7xLnMeV9tUtj3y2xijBPLMS9rg7bcP+bsA6vVBqdTAjtdChCqaGn8vFWn/gjNDWP+tyW0KLq2iP3brzJmCzxy9eQmO60eHMvuCf4V8y7Rt3xcmYZAMfT6p6L7gYHYhN1pf2W5DFMD/Jqx5uVINXsHu7hKB3IvnHmeQ2pSfvnjGLrrDHl+pJdlk+LlwIpW4kj34abdAiYdGsSQrfyWLfNYebDvaVpvJOcrERWHn7uzvTzLl3fSy04I0JGpb2uPlTdbgMje4re+MvwUOekXrTayPcU0aj5fQGkh/ZizMEzcjCUSJP9OocXFF88A+ecxKOgLf5pHkwFm5zHAv8wzabCBcLvaqyzxieFyS2k6UHMKxzwOwAnq4DimdVKkJIL9nFK/8rZz3d5BSHKBMZs3Pe+chfdJnbkFVaDQs1bCNZO7gz7EcHNpi41RajdksB8o40Tg/WBd7pmAY46tY5hoRL81UKgVGOl9AsC2nwcbZnzdXnXtBQX5QatU3rxsSlTXGhHAzxo33p2UIGHbb32e3KzJKQJq2aJffaPKbbfd3Ytakb8A=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000772 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
