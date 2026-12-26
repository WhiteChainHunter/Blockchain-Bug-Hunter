# [BBH-2026-2-000296] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000296` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **24 days (extended)** (Sealed `2026-12-26T14:24:56Z` -> Unlockable `2027-01-15`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-f3j2-653p-mx4w`](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `PRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `00dd314be4dd8d765377997e931470999e800e13f153a23a35bf38354021d62b` |
| **Plaintext Size** | `2236` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000296",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2236,
  "plaintext_sha256": "00dd314be4dd8d765377997e931470999e800e13f153a23a35bf38354021d62b",
  "salt_hex": "617ed93908b9580cdfaf91f763d6bb094b9c6f775d721f6d632686f253892d68",
  "nonce_hex": "6f34e7aac1d60ea92021d48e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000296|2027-01-15T00:00:00Z|00dd314be4dd8d765377997e931470999e800e13f153a23a35bf38354021d62b",
  "ciphertext_b64": "PylCnoh3RUYGtTbthF+DpanspfLW+LNpO4T6ihLA46u2r2IQzPrhCgZ5HEBLuk6ElO2lG51kzmGxD1Xe4agWBvbRDott3cPjaTKy5qyFN0x2nfrqvrpbl2M+1EMxj7LIeCyPiGh9HizL1dSq8d9ibnnZWcssXufBzXkcbSzYgl7YZgjSs29KdNcK/QuiPqACISzQ5hUcxMFm2CTIDpI+reyEeZdWQAps5YC0Jp1rt9jv2NqOgAL7hHbtW4dzzBBBy/hWLpHC8UmqJ9VbvJEEGRToTwQzjXo5tbMi33fb11RmK6eh11qzxaOcqLtbmqEtIW0sdb+aeF5rDV2TmKLAqrWSS8wS0UGFh8Em+A+e+5YIi2EJcFwbAmkIgUiUoLnqgimtCWaEuJKlLT2YgDyXmo92lKqJLIDzPR0c7DyjEmbK/SftazbCpWZYJDVyyBlhEWgxOMTRkFymZKPoGLyc8cB/R3PXBZF9doagp7T9K36rioNXfXe75BxhZOXJDX8VgM0RYJHwSJkZQiWcxWqMlCcReRuTh6C7DGCMnWVpZLRwWx0tI4OVoAZqwcKC+kHuDi4NRfb8C8iNgXAtAcuT0FkOs2iCXiCAAweb8LHg7lnd3+gt0Y21wcYEfYAU1JxE2uBT160XoNhJ10lPFKBPMVoGj4pu3fnHefappvQFYA7oHc87wF7ecvVWJFK17vQm6ffon6NoHBpRvnfK2OZtmXYCjvBVmyN5YwI9RT2XMWmpQ6Hm2YgQ6cd5glQVWDU+n89ytuX9mPTN6hJyqBHpn6NZM1TtrcYhcxjA4h6mFCJ1P0210E1ENVUEQdHBAfG+A2QyOD/3KyEkPE7FXlbUcS53V+I8ift0FtUN3ZRIaXpmC7cLewb5+Cr4jDUperQBnBBHklaq09oCZh2ZUF+ZBf5ONovFWC730rB/4279EqzGZtSmdGzxsKbx7pSP9hkylCh4Pqmr3a1LS5MEXnXWLVszLNf+Of2LZVhBx/JtvU/u2NeA2HF3BJuc4uXto4GyO88LF7Ky9yvZg502U89pO2+sad9+XMaZRXwSI7qwsLjbbINLp1fyxhi2drZ2PflvABs2fBPb5ZoRivL1lmc4RsRLMGhHsN6b2UuUk0nz0e+tWokGXqB6pccs69dXYh+HYN7iyazTLyQI8S97VwdhqqLcYw/DJlkxQqXY03r/5F3nutzLnHOFEFIKgf5m2HrVYSwzcG+7OvmwrNGxBpXVvG9yrIfCz6qRO61cFFAcO8LQQf+LRQcGj2Cd8mqM2vNnFTMyNchDQZSXTB/LByVJlPTBSbOkaVkz2KOcQ7Yd4/hkmkXwzpiYjv4vX+tAkBRDPGtyRiOFuzpp943pXe1xMNhijJBFZ+qVGEnlbEouJK+QCclq4jP70Fa9fHJyTnhoV1y1moYU7T0ALlHoeeZ0/3YUeoMskfkexfy4jG2Eu/l/Cf/hTCZCDF99PrfXMW6qCWC1sNWng5mTv7Ct1K6wPkbz4sVuzra2tB7E8WeAXdW9/pvz4dizRNoCgcGqijvEnatpAUsq0FLc/3fA43RUjzDvhpz6lDW01M1ujfmOQWoBgEUUKRHkiERlS4z5OQI0y+rMVrSVWEr5NTfzLd5nNOjOTe0N5WpOFyfGFPkzyiBTfcy3bITnTRckIunN0MRrLJLXabnCh+bXAlYpngHsNMg9LUVGAZaWDGrta+aUu7zRl+c9UcHM3RFwiFiNBVNXTfr+ghi0y2nkolTjDPvLdes3KuvDAQbt3A+iCInw2p2vwdfjKC6+PshzEfdMME4042BS5fAsNCTNMh7VHIfr3F8GXxzqx3EAo76fy3Jb3w6tEwlLaKWvHQWWgGUw5M+sPqjyn4zuT52DSgnPcJzJ0ZuYQa9AUBnWItsJnk9BonXrJrH2PPANy2ANgbF2iliABly4iOwBY6Lt39p2bKU9TS0uIcVgwjMY2Gh3UZ3IZwOJlTjHoY7Msz8+dNLXbOkxNGpGjH+qoHEtdRpCQ2hV292GmKSK0gP6M9XzpCcIjnDp1yPZFdC4tV4RvniH18MWtrdu8qx4X4C4mFljI1oqA9TSCGssIi/MHwvMwQpFNWq+um5vCX1mpnN15nLnq2xU1TrYscADJm1t4rlaPW1uaT0exRr7MyQD8jKpc6UoLLkkp+Z++ZqZbt4gPRCdebhCtPOp0xX6b+pZUJqQduilz7HRKUlU8SKGhP6eyiEYveBBXaTvmIoGfcmWkMjhTkwlYPKm0sO45mw9agC+SApI4jDAhsDvDepKdhAZwEkHTnW5ygbpYW/xMt8IaqUAFOkw0qsGh8KQO4CeQR8Tawg7tuTCkRkQwTYsl3deTpC1tfZ6d4TeFknCcKpPBsZx1hpjOmOTiaWIxgResrbzWRDnV34GUfwjwTp48BaHac5b3YlnnNL20umTvqoQ6RYZoxDBtCaz406NPj3+sYhf6nXjnvq8gsJaI6ML5/rGUaNjiBliQKNYKGekGYEyMshNB3IKx7mBAAGFLlSk7K9kjwEA7ul4GA+hmm1YODnosujwmM+0h4Ps1F14OegNxEZRaNLDAUEs9+nwns/sf31nZZgiDXaxKpk0/CagYhP8Pxchggl1Rra9jB9+9oeujzdgzwztrOahXoYxtClGMpllMeSr4mn0tKr7frOS4SRNubHOivEFICFzLtxdTH4np835fmmR9GKVqYkSRbnC7+dTnqSXWpw3K/QaJgwpUGBZvLMtJHdPqIP5yUuX79OP5zXl2RU1/ec5NT6adBN9MCH0GYnafXTWJutlPIV3qyKJNG/7O9U4B3McWf/ubsuK3nAxKDC1k5EOkqOsM6kqjzPnJxgOvXqxHeHCGarH/EgKMcys/M0WeOA8SkC/CZ8ESHI83r24o26Aa4bgSrLAcHh0SnwmP+qJPwRrhD9cVLZ58KI25ZueMhA2JQMgGbAdQDvhQtDJq/SPMpf8wU7lIcK8lQd/VEjoKBzSrNC1WaKmtSB44ert6YEJjDzdZ2gT9p8="
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000296 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
