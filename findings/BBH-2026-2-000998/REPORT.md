# [BBH-2026-2-000998] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000998` |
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
| **Plaintext Commitment (`SHA-256`)** | `900a1e93435acb45080aa3ed25f73c9bb03f0f9c7bae7e1cb9f80f81195bed27` |
| **Plaintext Size** | `1294` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000998",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1294,
  "plaintext_sha256": "900a1e93435acb45080aa3ed25f73c9bb03f0f9c7bae7e1cb9f80f81195bed27",
  "salt_hex": "546f20047f3314d448dd0d6e17330e20e07db9b3e4b6a0f3325f16c1787417ca",
  "nonce_hex": "06868c76d7b02c622d44e7d2",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000998|2027-01-24T00:00:00Z|900a1e93435acb45080aa3ed25f73c9bb03f0f9c7bae7e1cb9f80f81195bed27",
  "ciphertext_b64": "Bs9mbY30lpeovgnjhB9zsfuDpcr3lhD2v1AO8B1JnxDdc+cMmMW5dXuP5+t2QdIoq29+qdm3wl+5m3UEVQzINXt5K1dDPDfssvjJmUuv88RG945iu/XH6JtE4YGFy/rv7iR8YjviA6q21AF9tED2xm35QJunz5nm3ufOL2VsYDq78GSbi0aBYjMjYPWahibhVj55ehu4iDkjLjD5Oc2jKy+sd7uhz/H13y9b6h1AAp/QjDUxF7tIxJ1jbH0YkOy3vpaLqyilPikUQGOjnrkXQEpJTfxeLzB2e0f5sim2uOtZK5t3UAULNeWxzDYR7dWJ+SakHjhBK0jQm+kr/ErGqI3dVFeys6kjrSwtbXKjP4EyIOk/s/2G+oxfEuayVuM4xO+ayoV9DL5HREOuoyup/d8Ms7GrEBX6reeYuWgGZYmLsX3HzqfpQJJc/bKtMxB6JWyojVyOTSz5ccEAypbsijbaJBkGX1wkDcgEU954EAS5s6f8isXUcMXf+J0gHY/7T6mM8kGYeOAr5OL+CTlSLFOijsF4sLlUUIzwXtyj/bfv6gbn5XXI/ldFG92VCuh6DjS2Zss9vJxxrNbBKltx1VaTIhIIv/t4opVzEvqS0gW4uwtPdIE9K1JIgodn16CD017orLQwzwfvPXKwYarjL3t2hCHEdx2RTvAwpG8Q+Xg5HKYp/cZvCJrI8BgofFlj20K6Oyu0NfaRNwX9r5neyqKRZW3GGYaNJUjAlNr9nlNMRDKlfegvBtYpsz/chEH2uSqVtfzNfb6oldcIC6khoOFvlgFC8wBBqyL4m074Rgh96xfsmGyj5EDbt2szpBVkS1zzjsjO5SER5Dky7UbFsvnpcHPw3yh4GEeR2UyVtysnPi0wI6BDubFaDMejWDVtVouT9gWj+SnobyUO0vhfMGmh3FKS9PJgDtx2Kh9SYuWzCgLeh/REQ1iRMZtKx2abV5DWOvlXEvUz3Wb+FJ+wdlgr2ITfCffCdChZLTyErK7k18rCsIim8Kf96nnhZAf0wQPz/UiX0H2VUrlgdUc4aLC50A06OGP+h2tmdf523rclRZj8S3bMX1aAsPnqeiCm5FWz2bsTNr0SBRz5R3PV/V2x8kCakGvKDGdh+Zf+pdelYUf2WWGSToSzeSOxL9Zokkr/ATtF6oVXRfuRlrQQsU1SvGOLu9bOXgHOSW0dWdwO4GdtYsPP89zbKbMDNbqRXR+6WoXyPr+55yeBz7jpQeiEB73SjijjE5NJuJ1BXPc9nZjDCYnndE/58PbfvgRwbYOuWeioK7o+LKP2Ukb1RafWnfg1uQ+so/TwMSi8g2JsWA+8i54bLGHwCDqix76BzyibQC3cudLhuiYlPw8yrTI6Rr15WGnkvCPqA4pQ9OSwelsOHAYaXeMdbLDXgPpeK1a344t7mpZS1B7B19bdB0eea70PqlrAtMQCa9BdIf6gXiWURnivXzot9JkCKhJ511o25pcypaTiXmHAeX7IarCR+KcaCuzqsYwb9/jC2neDa5K/hrxVAduL6v4htRMh1yWyg1hSSIpeWrEjt0Uju+BycK/lKt3L2l6+w1HpK7vkx3j5ddOBKfpSMkzfgEkqHStRMPlciBqI6h0RMjsXdq8NMrm0W6E2lxNpaUWA+JjfzXUvJazibr6bkjOFTluRp8470ZHh4Dm3f31tOt/blJ8qBK/uBDd4wgRqMEpya9XN9uQQCEU2HzCI224odQXGPEtCU0ZolQkm9r9gScU="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000998 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
