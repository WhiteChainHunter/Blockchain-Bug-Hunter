# [BBH-2026-4-000752] S4 Info — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000752` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `25500fd3a6200a99197373ab00eb40a800245b9dca0799121f972202439acdb9` |
| **Plaintext Size** | `1388` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000752",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1388,
  "plaintext_sha256": "25500fd3a6200a99197373ab00eb40a800245b9dca0799121f972202439acdb9",
  "salt_hex": "445ad7123f689055b00cf8476f9a0ea4ba56bcaa290dfd26e939c44eae74517b",
  "nonce_hex": "e99c388835fa65493778664f",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000752|2027-01-07T00:00:00Z|25500fd3a6200a99197373ab00eb40a800245b9dca0799121f972202439acdb9",
  "ciphertext_b64": "4SUBRyO6g84h29RBC51vPbMvsJNRtsCZFMzvDAN8yX86nvihNqagJmbpY5Wygr6dyoBkrdjS0CFXalS6wmHY5DNUpTef5XyIy4bYlYvWrd7O/gyAIhQZVa5HSOP0riLMBE5mf4Wn/HsM20Af0TY2QK9U/RpLMnmRi9IGaIQzA90fwKWvxkuXpjSYznKRjg8+PiIsWYljqvVOE6MXEGGvUQVuBbQJVDu+vhyQswERHsU78jw2/VQg2j/MAZrLKkeb6bL3yu611j5pvMaDU7ax8biX7nFtSdE7ROXjZsYHtSu5wT257pxkJMPhX5RqQ9fZLClMRMhD2SYdloiNhVQs6M+fOVwsuBYqbzsU6jEVq/OHGewmNgaAT4oSlesL0n8SsvqD3pMsAz84rnLNHd0HlzTcfBKsXhQRjFhihKmdorngQbLYDp8Wch3OlCIPrGwDRl3vm7WyLf4ADOSxYGmpuo4GjDjffssV/kRUkJPZsXKbCX8IwbR4d5lLPelYk3ldm1fBAafqx2irx+BVUXBGLfPCygqUZj8vcRp5KphyzKtUhbZIf9i1grBLWR/TVWxQeIW9EkWhYEwprDLa5tBixFZibOOZP2oRDlT3sMMlBRoCkj3S6LBpIYoMg7i1YHQmw9sADgld/jIcec6U1IJn+pHBD/WxP8Qjy6f2zBuVQROHc++CDCc1L6As9wjJ/AfRQDVKN/iEUQhAKqNMAckkLUQiRhuuQamFvMh5FrpgNRVwcoh421J8hCiz08iEM1Ro5E7+K1bMaIjbDEsuzq8X1rKi+s1Vesoma7czilRdapX34Yh7yHDi5ozG2sIO/8zAnZMHG06tK8sAdVaDLHVG5QYAqTts9npzGiX/WLDBXqpQuPsbNpe9g7QWcrQ3uRF3jUwz8rKzB6xN3UXr99xocikpVPqRdaGZYFgrRhP334u9LNkyAbyb6kQb2KMZeyFXlUQpkd+hsJv36eA9npgw1p1Qa8AUnmHzQCBuAdwdIDwrTjwyhg+oyazRXFiwscpNZLj+soAZIeBbLnf1WEGrbuI72rnxDSrk/5fpJNF+rWWGfhGHNJuAl89l1ZPXbbhv3XQAlxSKkmbQrFWH46AaLKKaKHmPS/IIzikED6jXipKyqR0eAPhtz6tW+rWxkGuPhdxxkE6Hly7d0pXQvxirNUBzbAyU29hVtnood5183WIL9l0SMrdvSLBHp1Po1UFSmI/gClQSW2Tgxv98ebqrf2K/oldQG0kd+amCc8KU0dZE71xQJeWHxtTR8Z5bE6Q+OQq+vGha1cr4t7rzcKdbtoXEUmRaPzLxg7p31MZetnFf6ubVjaJllqO5cmO4NqNm8HeczfxIu9FY3RXm0kq9A8Nb7lJPmTQm3hJ7AhmB88lErDHSBNH9oTXaYgpZ7RSLhKm1QFwitIbLNNPsiwtNYLmMkPSkNTtv8/MGPJXmBS9JPLIXQYuSBxNHMojOFAtNmiZVUiGQOWYGbx4qBVLjdO7I9UTzgaux6En+XoeLfmNmKnX5+x1hnjUPPwfkG5s07FavUsw+fnSHM0p66x2jxgGFZKTWnmpfrFh6xbmUkEk6uJhY/FSqy7lUOLzz6/wWKOKU2g/5d12YkIMBQbfCZ4URnEPZdC8T3yEIRUFX5+ex1tlmBNftawDm4TCfuo9/xecPIIAYZlFGUHt3iptJKgMu80Nc7jzIS7mYIjL2xrl7ryUOcBpNT2dLir+sjZUyzPtQxCEPet+Rxr+Vpm5IhbxBP8H1nW2zfDrTp+4tw1SkGgQNYBHvjlLFK8tK6TdxsVQ0GKJVmFCPQYeOipGGgr7uqzswaeIV3IKZNwWy2t/eFVn7/4XCVHzIRhySyMzCiNpK2sliT1yZLsqb"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000752 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
