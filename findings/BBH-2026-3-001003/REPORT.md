# [BBH-2026-3-001003] S3 Low — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001003` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `c33b2352f11f85afd486276aea9d14ccdf78fca5b421ce1334c3b0858f9c0ece` |
| **Plaintext Size** | `1148` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001003",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1148,
  "plaintext_sha256": "c33b2352f11f85afd486276aea9d14ccdf78fca5b421ce1334c3b0858f9c0ece",
  "salt_hex": "d440268dbc716ce51529530ae10473f76cfb3cf516b3f5fdbc552656c30de07d",
  "nonce_hex": "adc98e638cdf38efac4648ea",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001003|2027-01-24T00:00:00Z|c33b2352f11f85afd486276aea9d14ccdf78fca5b421ce1334c3b0858f9c0ece",
  "ciphertext_b64": "sCxVEbKwV9LhcverKFSjdtBFS9+SaljmbbuECKraObH7D89IrbkKBGWDWohq5MfgFwSkgPHMITK+uEyToeQndKtj9SKdLUKDZHf/au78ubtVeIAlYUQwYDW1VXLxSAC8dXz6Th4KvdiSSzs3Voi67NKxJFcEsJEHSEqwsic3iQDeorLchJ1WQuPUHlV55ltiGLnMMcW1ElNvKacONYtMXLUXrTTLXe/Orjb8go1rwoDktM5Zpe7aYHsECCAvjtAcV7NPetrZBOCWfND5qnhzBhDMGMFuQXAWgGsjgZgA17Zwoy9NcRKWbimk8LlH05d+BQPSEybkEXzDH6St/S/fXO+AKtKiXlbNqv0AiqG7U0WJ6EOYrtDZpcjc6YtPn0/qIiyvue0aSYw8oTIUfYyICy+48MuRG7hDcdnRQvFGLZ3LiT6lvgrHMmEXwbMNpHgreK/RD4EnXXD+Cwn8D1fg7kzbTRgWFH3DhmucHkGUb8FX7IWmnWfwc6Qvc1VGmNjldLPn2h8H6/BeRqq/Z6kaRKv1A/LKVRisPxIkKpPrz6+zcC3ZH2Gs4rqHH/Su4m+W15uNXRK1SJ8WxHmHQUTCRhdwkq9QN37QngFayrGzlWE02eA2RzyQIXb1hizOYr4Omi86Ip82gg7UCk5KOZB/AO+1/KnC6tlFkjnhs/N677BMO/i0Uc90n9F9vxzFq8Q5IeM1CoqaQil//QzlhFtfydw7ZjRqLzOAh+rAZvoo0T6EWnBy05m8sjav3yEwt9IiYFcfxdOetch8WHBHm8c6sk9D70Jp0gajCq3eeF4khLPuIc8BLyoEBD+EQcR95LhvbsAVRi51cQi+PDGAbn5/hvkNd0+qBMtegMFOhPlmQ5u2ijgF09fcZ1lN6Vx9X981lKLMvfqS/rIaG978wvtIjtyo4mFT2okBtZIfFm4bfRVugwmqC9QSoy6bbP/4jVBpD71jjD37BCShkFOtkqt3JM85qYPysmcHIQDshIkaoMsbW43o6waZFH1ZzwDpXX5cQWiMeCBkbZfgsp7lO2aew/da/Ji/vl0cJdjfsUWOrWcRMLoMOPPopOzHlVPd8mqwxcpJzu7QxDRciJpugRvnpVlN2khXHHh2LldI89xIB1GZ2kiv+UwDrWHbA1X3GG8JO7IxwGGKMK4i4e96fO8vezbf76cJIvSH7d7QmFdQTyvuCVUpHO4XhSEvvedZD+Bhq9dWcq9PjTFz8aVvahLU24beWFyKEwM8doRfxUGDEg3wCfVYYpsG/osQkM2XxB5LfH4bRHUkIRn38S27ZziWbgrPBq8rHZj1rySeQCiMI6vXcfT3YKKPao5f9AUqM/F25cCEpogGca/f7/1qbHgI1GrF2wD/+is3ZNYbWglzIxpdBLOgegplPAEKijkkuuPCDB9xskEFjYEWhz+feEFEm9N7X9imCmX/JYu6X7H6w0WIQO3HOuQp/p8tYt12JIbOlvWXH9QYA9DH30+RlPumzPXWOcJWETLTGHtqsBObpTWSHEP77VKE0YEPKSrFYzccHwKOdpihNEjGmF1j"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001003 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
