# [BBH-2026-2-000992] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000992` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nexa/nexa](https://gitlab.com/nexa/nexa) |
| **Pinned Commit** | `da0262d4297a7c10595e985b4e7c4f7ba0178f3e` (`dev (tailstorm-k40)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md channel (pending send) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEXA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5bade19b8ab032aee76b904f12da671e2296352355eddc9e4f4506f716eccb4a` |
| **Plaintext Size** | `1247` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000992",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1247,
  "plaintext_sha256": "5bade19b8ab032aee76b904f12da671e2296352355eddc9e4f4506f716eccb4a",
  "salt_hex": "4837f0b4fb52e1a01278249391e0e161979f057b16dd1cf448d8fa67cfd5e291",
  "nonce_hex": "cc068b3539d533f90d57cf6a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000992|2027-01-24T00:00:00Z|5bade19b8ab032aee76b904f12da671e2296352355eddc9e4f4506f716eccb4a",
  "ciphertext_b64": "6b5RlHAdyQLtnqPm/sZPsoJ+3smIdacV4fyjzxDis3rdJYp6MZQ3uZPsQV6+LguZ7RHnQaAcFEnUZbJK5vTgRU44iqlUne42ReZ88SrCHrU3OEXkqRT5696O6YGqUxQTXUAl5ADxakmnpVZ0Lf9r0paG+GIKimM5lXIGO22ftzGaALVWFtNQgr1bupe/aX0q09rTkp3EuswM2XXyTI1pe1jvf7GMPaXvUVZ17xb6K2zkSSqvvwBmqdWP2HY7Fe7F+ZZlQPFs0/j/XjEk5mR/dNdeuDjKCGmjpC4l3rv05W/8WV0x5VSMnHhYEHciTvMWmSAptofH9umVr4FM8LNw82CKOa/7ujqyC/vlRnqjwvd0niezzP9924r/m6mU9OhUj1aJJmeR0Rd9EUCR9zW02voZBHxtZGLSN01Tmpb44HgE9WzNyE/fJp+YMbCn+fh3s2TbdYVbkyN8hb+WG+PcjKrMwLhd9n/6GQJWjjV2qLf1nIa5RMRJxeE7XWwpvGvdusFtLLMBFlIZBUZjG2Ieb1aO3UZ3Jn2hvp1Cf99YuPjtjTjEGjodCLggOAw5Asxm0Otvy3HBNiMVktjk6Uys/7APXRQ5E6B8ey0dxiHPl3dvfo0Sn/GKVqovrpGhjq5is3OBuF78j00+NegwhHU7we8nGJN6gE+Rp0+AeiiNcmJjD5KmUl9S18/uPzqJagZ25/XWYqgKcM3STKM8D1M1dHwc+uDUv1wq8xFdVLqChIfLHCzKcIpkjBKr2UuV5xRLdfq67/+qIgVG+H0krp8fB6Gf1Q5sgVEr6H6di09UyIfoGPhMZ9HaTrZ8HonBM7KYefn93BJxZth17Cys/T810HvVsIj4edzyyIUWmXkrqPSyItA9Ktw0A0Lw/aw89l96bbu1QudL/S2T/BhM982czIK668ZvL07fEdWf/xJhFcHlJbfd1iBF0WhHDObfunwJvR3HeJCbFqrwvcGJ89vZX+l4+p21n9QIw7JUF+BR9F0+iyKDm4tBj4NgkEzHJNGoJp9cYIAGYg6l+dwnip7W3fU+OvOMAjyVhRMj+C/wwEGGoV4kunsFFpT09mucQfbyxYfVefqzbbgQ5Jj8mLNNuL7M2W/h9SehdnnDaGjY1NqrxXOHkK3rcvcdyD/yQJeRFCi5YPFO+bcQrXxGkhL76O0v8HuWht3hv04UYTPk7VJQLq8OJIOBtPlr9S4UG5gPYZzVuCvUV8EGhq4MipMqwCnV3kqhTGFumH/nWo1kJ6GlL+kWDHOgf7ddYnmlDO4gsRHVx2uuLByGCCBJjWlQPx3fdsVr6YTAW1Hw3+Dk4TDScbsCxrd2xQ/BX7SdcNSaaPzLfxDUQOBIiLlMLh8YYoMm/zv6ZZAgGxC5ySd0vZX5lLsyEIP0tKjfZ335zAMVQBftycOyUaoEJOZraAQB338vM4Z5rZ4CrgsMNsY5v3TSIjjGxmmh+2kvNwaiSDn4YtHat3g5zbMDHbi8wCSJeZjYiNERpJq7hCyQS1k/9RdIVFIoZ6kenwztSP7XirS/HNGG/RbXta7oPoCxJZcDbURkgiOUuaFKgBPOM7chPXFnNJ/E8q152OdvuZmRX4hAepwc0UbiqVz1eE1ZLstVEakG68OilFUh87Nhv1b5kqRuN+TXe1nCnaDbMtsj2gfenhfIk9EAPw0YuNDAZp1r"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000992 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
