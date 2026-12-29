# [BBH-2026-2-000400] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000400` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`ffa04a5b`](https://github.com/nervosnetwork/ckb/commit/ffa04a5b361b650d1d7287be66e1f96390249299)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f1bcd8fde0782dd0e0bdaed09c14adf41f366fb500a86bbb488f3368efdc2b50` |
| **Plaintext Size** | `1450` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000400",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1450,
  "plaintext_sha256": "f1bcd8fde0782dd0e0bdaed09c14adf41f366fb500a86bbb488f3368efdc2b50",
  "salt_hex": "f4c8dd9635f69dd8970eeb73e00e0749fb34805d97e7fb70d1c6b45eebccb162",
  "nonce_hex": "8fcf9115a76bb1d1da9647d3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000400|2027-01-07T00:00:00Z|f1bcd8fde0782dd0e0bdaed09c14adf41f366fb500a86bbb488f3368efdc2b50",
  "ciphertext_b64": "JKxR+iNTgp2wiKBalLRrnRQ3JSMCzOEhcrq/vpyoBjb3IIvpfVbzLWqD6yzIx6y1XPt06WPScMeTOrO1a8GabCvN8FpxfWQZCgUI7MTvJfqnD9L/ZPnsnNg6zQM3zqoX4A3i3gIHF9oyR+0qkhz0FZyckg1BE0g1QDuLgDixAAcrhbWdZmuuvEiZLjDme0suIgtvWdIjn7kEiSJMh1cXFRSmtke7lgJiMZ9SacL9YjAllXfhdckk/LmVs+9WYc1SthdatHnK5g9db7xQnhBw2XdQRcXTs5jitIZHjLF+0YC3korZlMWathMmaVkBtaYqWUs/NOW87HDtPs26G3CrLK84A9N4rWNE7jYHD/fBICcLxMS5SyZjT6qcIWz5QC0dsmcKDMdnp3tgqwGzqk+m7gvrlfscgXdFDIshklHhSn0K5QKoDQ3phjqKpaBlnzaSC+Bv7LMLhz9Eg85/yKsuxo1R9u5tMWLw8M7LjdYNd1rHovUDC5uRRX+CG0Yc6FFprC02Ofnm/Gh7luCnIqDwLa9+mK9ZKo7uIvVdNh6OFaNQXnmHozY3CyVYD8XLcLEFmDdrIPgNvCQR5lft9cLyhwW1rXBMwLAq/hpTV8DVgGh8/ZCiloMAfJHewdzlInixztTwDJiXtdmGMptojTkMNTHgn3Ult0rKRaWaZnzv4CReh0BmUG9jylC1tCZZMxNVuHtiqKAgt5S+icNyH/jEkhaLtG+AXDLSMj7vxkZdarIEl0/SKyt1MJvpl5P3Jv7x2fLCoXSy7gjYfldIHB0VNnjhl15tfQ5paCX4SVNuyw/mUxQa00w0h4JpLMVig4JrBE87EAfV2qb2uVRvn7ehJBpD+3nmUwIFydxjcl9rFxd/7bOb/k+GqAipkugx7OPGWMJ0POmNkyuRvkW1XCtTO5w4EhRTBbqmAWl+CI8+zBi/gQ0st7x2fLrCiKHRaK4dxqrqv7Lcnacdx19di11QqjbjLiBj6QJaLbQDcpTFms2k1W6hsuLJwF0cB3vX8YEYTCG3rdoeadjuQ0pU7S5ReclWKm8xb3xcTH1hI1dwUbepPjLsv3pBIDvSEaJYEwCVql46wdVWt+XbapFW/TLJUz7w/K0OHITHZCLOm+KcPmEy7/Q/2dYij2apuRp9V0KcTuxVgyQCMD1JhcJQUarUgWTKpPbyNn2VGvLUyfeGdm/O4o8/1+UQRnYg9JmYSJs8fXZ0pqUycYxntzK05UQe2Wipf00wsfBMWo3F+tc+g6vxd62+oHKerYhPrkGvsOjPq7VnHUbDFdERrg9pURszV8tnYCC6+B1h1511m1lHRt87ZbclA6NEvlwIrdd+X1oK830xIrBLZaQXBjsb80M25QE4bO3sQozopbwp2MOaw9haAtthJ771aJYvmxtNgb7knWE/GNpUe0WsCRS0uqdsVTN7BcF87PNogmh1jlZ36UPkwOyEyod7KuIGB8r2YLP/iY5TV42G3CMXPbDNP8fozFlWdzYwuCfoNs2Cx7qdiFHYmDIzhFNPbkWE7BOhKeSWYt7Ikebm+tnDtrlDFfEzljR89N4VlpheeT3TvAUCrsZU7ELaKdGZ0ooWsAbcICmA6L8jmvgLOTR/uVGIWuO78pYuaQAvMZmgTvXt5+gwJltoXRwCb+ML2l5zddSMZT/vGlZH3SbYVIp9MB3ILOMOHfmg37JcxRtGe/MTqYtP7X6MGaZk1ojh7TD263jMrWZtmJZUkCYtWvwf5LIMPemGx2kslhZ/mX+jSdPsIoiZ2mM7e95RF9BjmJjGsPYta/8Gb9OuqW0DmFnl7AMzg+uEq5TLpsuLDh3k7E3aNLccxhob71b0AxM9jwcqRvQN5j5ytPgbeM0EV10jXZL/aeBv/x4bJyXD4zE6STwJxEVNTZUX5b+SdX3HFImBOopkvaPHRyuaXuKVgFyVglz9+lOSpPqv1l/puJB0pAw="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000400 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
