# [BBH-2026-1-000983] S1 High — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000983` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `5107fd8483da8fae0bca27d182b5a81ae31431d6d52336b0fd9c1ec5706c564f` |
| **Plaintext Size** | `1432` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000983",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1432,
  "plaintext_sha256": "5107fd8483da8fae0bca27d182b5a81ae31431d6d52336b0fd9c1ec5706c564f",
  "salt_hex": "e49851d371edd7400696ab052a5e3695c44fa3d32644a4ff2d8e7d9dd889ad9b",
  "nonce_hex": "2edd6120b65c4044bc23a152",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000983|2027-01-24T00:00:00Z|5107fd8483da8fae0bca27d182b5a81ae31431d6d52336b0fd9c1ec5706c564f",
  "ciphertext_b64": "9pwe6apNhewA8rFepeSPkGfdzvUUyZD92RoGtcOKriGaEvuKhAEHUKjMIUDGaiKIQmPvU3mGK/O7YOzyA3BNCFYlGuuSiZX95NkZgf0+67u5blM0BfcOQjdGT6/B6HeN4RDk41BL5SlWq98RURDxweA8Bvx5CLmDh5MVpje0KuAoHzwwGBLW/Iqz1DgzOFvFKx6ILVvBtuhONYs+rC+EorjdMgbeBn2z6FtTOCtPjZ3nSgAQkglR4kMBN762Va532l41k8Q4xCaOnOIDg7F+xBmHh2ZgeI3T+S4oEJu/0AYl7RRn0T92s/0NqFzO2qmEoUpwUMUwQpRiLsDh1LWtRzAG+9N+NNuvoTqrTCvFUDak3cjifP5pDc8xdbZWfycc/1p22jMrlliEx0AlE6Ng+2gSUkfZk6Pmsloj8faLPc/tvcK4GM+v9SwfUTyYpEoMhxuFam4mAic2/DCHD+mouPlDTzSEOzX/gKbAO4aTsMExdg2j5RDV+VbBe4pkkvWxRKkh6FTGFJzow+GqUQz32Z2yryOK0LDQGBZMCRlu3njtEAcEcom9aGKYhZ0gpzI49Zw6cJuNA0Bh6H14E1/g7gJ7JUAkDR/UUlOrO6pYjgmtSkE8s+hPbTeLT32nz585x2ScUCtdi7jCcZX6crsiTI2ZUz5vf5JtQKadjgafSVQ/q3SMTAQ39flq56abIALMB0gnSr3oK7NI+aY77/ZWlppyWehWVaR5sLCsPRZUhpGxRHtoMBZfwrtY/d10fFy7o1K+0n/ul2Z/Mz4rTjVNNG6s9cjLoaNpq2HR/ukvqJnvowt2Bj+ECgQwW8oCLG74TarGrv34icEyPhZkmXPEup12IHuNcgCbkfyCxAL0/iBwSFADCGB4uxJ7A8p1HO8yH6mGV4oVODpdcz64enAoTWKJAiqnRkr8KmzPZ47l6WQ8bTnK4zVK/1CGGN1JuajIQx+3Q0eBrOR6LJBzzC5jt6fjrnQxpyehh2AH7BJaU8DzfVxWQWH+Af6Uy/vjD8St8IirH/b7Ypwtl3Zof2TOUYc6pqwnh/qYfUopJQy1TGNvbAQoO8nKoMtRYUcgp3OOSqr9DbRI2q1pETf01SpZpHByC+cAeuhBaCdzEVe2/HDLOd+C+IdnWDazQozBAzQVcAiyZTbZnk3SUUxquuR8iTXdXB1N4AZWpBy1RWR3GVTtOoy69a8+h6o8bw/TSC/4Kmeu/FCDTVqntWZFonH5p4bO82QBuS85PYRimgEKYGWpkNx4gGJJbsOu2azh2t9faTgMrnLU51TlvFah9s78Mlo9UK+uDEBL9cf3uE37nOmb1FwQKNq7vgxxyfZPovunjAJFI7YsrmkEvg703pTMsDRzaQ7pripMscvqQ3RwzoKCF4TeWZFInR1EhjEPurk+0nn25Cn0GxFA5KQY8gU29penhmuggeWq+vvpkvs4gcAvyeuNpvgByB89Yvr1V580F0It6NTMTyKlEyc3yOI+IsSz3qpQbVWUJV3A2z0ijcViBd9nt/tMK788tmmWWAGKqiRpFqQW48s1FsAZA/WhlCdvY8Mq5A97Rqldo6vrzqHpyUGAhpRYeB+mA2wpRwz+fkefIRDzTRhVg1rnmf+sBTG0qK8EAsi8qstpRSqJpz/8oPFK7Tsui2wGaIxbCI5XiY8dYIiQvEXmXChHL55His4rpI+YvnbixVJ7+kyfwRPIPUQBSQtIPMLaWHJ7bm99D8OUYaM2dPg6BVzGmFn8oXOLB9pqj5QU2xKX/VqE1+kwWcN0TSuPJZhf2HQTCNSwxpfe/0jKYtPM7rzZMxpOFB3sa5IAH0VpJXxgRMEnH0gtLMNXXz42MGRIIFEVtz7+2J1ENC/mrxoEB9uX3p6lvuh9oTjrNoU+fW3+XOkxMyg+d0zEuiJ6gihXZGpv8nXuFSnJGYbiirg="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000983 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
