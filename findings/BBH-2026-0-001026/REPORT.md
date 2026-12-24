# [BBH-2026-0-001026] S0 Critical — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001026` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `31bc93dd4882cfed53f85279ab56e1537c78559cab6c9f57ad75c59bd2561b2b` |
| **Plaintext Size** | `1672` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001026",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1672,
  "plaintext_sha256": "31bc93dd4882cfed53f85279ab56e1537c78559cab6c9f57ad75c59bd2561b2b",
  "salt_hex": "01ee00a72334c5beb2c2ce0484c7f6ce2c6e38bebec6f90ce7c9af93aa683d5d",
  "nonce_hex": "50bd5b4672a0a58b5524479f",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001026|2027-01-24T00:00:00Z|31bc93dd4882cfed53f85279ab56e1537c78559cab6c9f57ad75c59bd2561b2b",
  "ciphertext_b64": "uqPxQ7BFEg9to4jodI3vZdQpxVuS87jtfzcFkn74JJqn4SXsmiPMuCILE9QGqz4akCczigkVxAPDIvhWqztoF3xjaURxXkTohnzxm/ms6bBwU9mdKmpXih4YW/YQjEI8QxSlv59NWoQYJKAYGfkBwOAIBsTd3dkgwKmg6TDLBFUMD3AG6mhyvnENgHQKht61eWLcJDDbZyYRcNlVlv+eYY+Rtosk9WPPTFRWMztKgleafwGf6iEezPv4xHsD/WUlrzwOqHxtIWtJ4cBhi0YARugQcOCrzF7BdgYN0A3wkiaYTUTQnXNDxtyc+iHgFY/CZlRAFN5pD0S9RG6kS96K2Jc4FeMEV1XzEUXY2ft32hso5s6/3juOzxmlrxDozqClpL/T93AxlQuWjrl3Umx/KuRt14H/8aCBEYwOqqqnsSbapAdSGM9dT2zkaoKGd5xTO1p66AqwBcz2kMtBmOjftcpkZT/26PhkEN4mfpWzerI2zkHBKJEdzWXn1dlQ7skgAANqaD0S4xV3hrYWpWZUC9hppDmv2t6NjlEbh36O57zhshOLyDtOVDNp3UpjmuDMglkOPDwidt2f6/W9NYoHjfIhJooIe77lhUJtETLvP82S5mVd5EfUihTlokdr4QTqaxmfVLRxaFtF+0mhGy0C/sM13zRko4oEEEiarLlkLAYOLfFBNnfAFmxix72AeEvrXiw5VHifEkAuatH19dOKr3LRxSsD5D8WURkgmUeEwMhxCz4Ltliweo3B1Uk7hnRmVLw5QzsjgM7X83kcjIVSf0EfE+Sg02qHTmI+Hk+KP5eQGWtu5iZeX+5j1GuvuC5mvPfKcgmgwwlNDGcDkcpp+mXjXkrNVEb/kc/uZVF/eQRLyHFgFT5zpVlqhq6oGpowv6cw/hJ0BZXhCRTcUxbapiMObNse6JuIyIpxkJD8lhpBAxhY4CQnAutCwJGU7v3zgHlreynDk8voUR+tzgaarJImR+kMOT8A/UkmFAP6Xz48kYLknIT02MR/KbDcuzzqTbOALlMSyhwRi8dJmUQYS1jolbil7gfQHMX0+LU9J9L7kRGtmYRYiv3sdrMeWub5+RNbu7UT5MjQ11SDf4fgT98b4SLaBR3ac9lcCWk2hx9g91QCQxECNMCp5Wu1gzFvTuqrtEVKEJH/DJz52mMe1fH/pXntZeyLIIpzGtH6DV667onF9Ch6+RiFoLuIQJjwJTZS3bqgFKF1bXZPXfXDF8r7Ys4gWH8cIW86Euag7n+fpxiNDzpTPNHZkk4aHTbVnaQkaNJKeXbdRmPaEKHjI+ExrszvcJvOfKGjPbr1xzeQ0b3H7c1VvXCuERKlPdBRFCjg6ZWvEzx6VGkFmwOvJACD5Z5v+1RqQ7ugKMR0K8Ulu58RXsee5i/vDtChVR5Clt2pGsKlQ9akdtcLNIIcZQBn/c7ATJ0psH/lL/rm07WeFvzdjPX59rfClxXXxLi8YZdqj+q5rkqOu3qCuR5d6BFush22wG9feE8FjjR3LPQdbMjQMfo+keLWnab0EJ5jEq8rh68ifZjDvIQUD/+4eX+NzyHfKY/Az9od+Srfj7fsHzKy83bNhgXOitQ2JDPfItY8H82U8BNclu/SNMGZHjGnUH8vIcX/OXDGWzw1UI1+lUc6gALQlZogv/JL8GBGw3lkfowzKP20TCYruutPaR7lm2oMp86w/eDMY+xr9c8N/xZ0D5tC+vwOmRXmFeWFxONUXe20b+i276bCzk8BCdbFMkldj72Jor3EwuPgi6khwU6UZP90jlL9qb9ZG7qbmNuJj5CWmbCPlUn+gzaxkpEi9rUE5CRzNEOJgZ8kZeV5+Oh52ZKr7FP0n8xaKW1HY3h2SzK6yqBvWdes+6afRZOWrXuN0ugXxOCVAAAu8W41vkB1Oz13Dane32MFpk0MeMAnvZoYt3UDzer6Qb05ZG2uw96LdibeXL0mO+ZK3b3SQLg3K57HZ17CY+ACTZs3VQs4pqnvv3Xa3qW2oPXikpP7mNmp9pw0E0rgv3so0Ud6W4bW31IwWKkz+TOpO1DheppHtd+3gmdl3zMZcBaheSjzQXViq8/W0s1wdNQcKZ3Gf73MPQHFP0jbGleE+6QOMbLIlObEi4VJuXQ65mW2Mx7wdcH03F4xLGqw/0neTPX2I+RtcTAeVuHV1RlKkF62hvZmIuJwhFqutSoDfrStgBqGl2ZxuzJC7t3RRAO6gA6OA+xnLwLLJ+D2QDTg+r7Ucos/hsnwa5o="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001026 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
