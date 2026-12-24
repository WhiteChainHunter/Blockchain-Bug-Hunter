# [BBH-2026-2-001039] S2 Medium — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001039` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `eb9db575832271090e33811f1587a64e22e89b8775cce050e18392a465ef1449` |
| **Plaintext Size** | `1461` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001039",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1461,
  "plaintext_sha256": "eb9db575832271090e33811f1587a64e22e89b8775cce050e18392a465ef1449",
  "salt_hex": "b8932c54f6ae7fc1e0a9c9478cfea8501b36f9322da9376a9f0acedca41d8f7c",
  "nonce_hex": "b1b7597e3e045eae4f7a8206",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001039|2027-01-24T00:00:00Z|eb9db575832271090e33811f1587a64e22e89b8775cce050e18392a465ef1449",
  "ciphertext_b64": "dpfjVGWTIapHHBWDaTaVPujdabci6DedbbmUwNhP+vmHTEB9p7H3iND3b1cxbgLnDsbGqTyZeBDGBVaiBZcJm4kpKc4FQNja2FFuDMyNmidtaSLGG/0YQcn05j+9skmmUkj+M0IVDXYy3kws5bLhJkYMN7slbQYlddOSFsk0pFhV/+P95bzqlVQHmWy+gPbxZHxpUHcryE0Sg1IohtFpOUgY0OArrN9z72eQRtbafQ2bnsb258oFXSULTfFG6T8BZPD3UIh/l+2mLu8FKYwIXrbZTLI/jS2KunUsnamTke5luVpBcQjknKLLAXc9/0ZQxHyH3Y9pcVqvSe1VDzMD1spu/2bBvoCMGqHAgveonK7/ev3sVqyHjhGv1BOFacHFYNY6F/EDij2L0A26mhIWNPvSJu+nNWmxq/zZ3C/xA15m7YWRmK2iZh0codjTa/BbDvDbCS+mXnTKMWG8A6HXKqw60rdGomnwzdishCHTosHwShRbOft2gkoZctKW1+DFpmiHs7iRGZRTZXGx5PJm2C9kV/0m6CGSywuOODpi5jY8KdDbg44hUJlpup928emuq5H0JTuqJabZnbicJcpjLXowEooIYBdKasnhKloUduNfs/fgs+X6AWyPBXaNeoe42k9lKwqwMgbFCEiUGGSpWv29451ZYwgMNoKE/lOwGrzZdlZdAkOmG/TwZi1vzDd14c+f3JO+I3zKWpD3otWzF2LPb0JlxBVnZUc9YjRyPb7XQLv8QUq22YDu/XvV4K4qS8cexu2pjb7BaTaUyl5ULK19U2/WrsHAUxE3vUNe0G2qfM2JKLYSWSISY22LHUPrZww8XHjwEwMRASC/pzH1W6jCzwX76T3/xDWqHk4weBUtgER4VQGPSXtlavDM1fuoRt15KHmO/f1urnm9Igj623YYnfZEp8WAPzImR4VyJxOJ4IZRj6rSzsX/rnxLHIEsxg9YwBEbcH6kOdrCQPbMT5BvA25ueonT3g5nVjSa2bhQR3c4k11tDv+AkHsj8vIVIEX7oBvF+o17HEWv30YFl9LYKsozDkYucWU403vjsNFx1oFP4V2hO+qalE6nNwDw5WdeX2wmYxDlWPiHt2fJr549YwU9wP/v16wddmzD37+yEYjVpJWfT+KBzbnmRUzKkup2enL1GzWGIMHgKZDdk6etEMCx2SXDo3t+xvtXMqQcioEamqx6oyeP1xw3LpAEo3vfVLbzU/Q4p09zxxs5pzLd2twYXzHJg8RwpqXVFUKLe+RW51XbDZyIgtLjG0d2h1LXa4IWhwXdizHpJc/nXL3PdkLfRd5plV3TJF0ImjmuRnc0DjzMdFpP09/gAnu2nlctavVh9ilWPYNDBChm5DT6ZYNqNOMbIoHU4JturyoeQlrXkU7n1iten3fK9tui02tnyoaFFpvHjvd/FaZdEBGm1XugW4vFILd5k28u8c+1H10hW7LgmJlBc831/ceH8ZAFqQdNZCqBgpL+nTtvBEIh6voClrN8P71HtmKCtsVUpS+pUktrM2XUESsz6rgSuIDDvzIkczRSM9eGeZgC3h0QOQSOFUDsB919etgzpb4/ulanp7CzGZEZXgJifodcx8a8mvg6z1acslNr7N7Dvl6GqNW4rvxIgfekpRA0CSqfxj7jpNb6dKwL16vXZT6CdGjolTsrxJYd7l3Jmh/GRJMi4I4Wp1E2aAZbxFxZ3WDQHPgR3uPf0Vg4DJLNU2C1x7ffDZGJ5eY6snijf3cCYWR79uCkzAKRbxP4Nx+O5RPkEEN7THcjrdgDnUKin8A/+eNCBXxIpcMI2KFt7T8jINbgCH+XxFxeKmfunZ3QyePlRsrGTT1H+TZJY3y/GbsTbzxGnOxNj/pmN3IPqHs8WgMDZ+sshu7GnCCR6O2RAIo7J2ZPwZcUvQ/oDTzeMVl6U9hBpywBBuzsjtfbTctcqZihhZhBeIgsU4bvOX0LgUcAf38V4w=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001039 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
