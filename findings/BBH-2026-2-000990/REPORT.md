# [BBH-2026-2-000990] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000990` |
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
| **Plaintext Commitment (`SHA-256`)** | `4a4e23caea86beb71dfff24af29ef7e60f3752151e1d56beaf6a846afb4d3ae6` |
| **Plaintext Size** | `1324` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000990",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1324,
  "plaintext_sha256": "4a4e23caea86beb71dfff24af29ef7e60f3752151e1d56beaf6a846afb4d3ae6",
  "salt_hex": "971ff4da729bd9be4ef62389c2ed9050d4f65e7b5107af2640332ffb035132e0",
  "nonce_hex": "ef57c4078d7df9ca54e5854f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000990|2027-01-24T00:00:00Z|4a4e23caea86beb71dfff24af29ef7e60f3752151e1d56beaf6a846afb4d3ae6",
  "ciphertext_b64": "8Ta4apGVSqwXCQvHozMBWQN7GCz5HNfhor/huPEXDGRtdH2r+jsaREoOkqs6yPXlZxz69hkaeJy/RTt2IheoQtwkA3Ym1VYW94PiYkszmj5WZYLXsi2W4jKJp8DSbNce506GNylbXOwFnPF/NkDmsBeJB05lvMwgRmJTqb1+MsoWF/7963r8tAH3yvTA4RKqYUnZ2UEOeETB4me1mwB1DT1Y76dkLruVY/C8+OBEAHk3p8FbKXeFyLa96UzV2FjT/AB//u7KDs5r6g29NtrqiRw7eKHUWQ1bvHfy/m/A60Ymd4RTyQzVgJXH4zTEdtlrMCJwks90xFFMSdnGLt0O0n5g1yWKAyh2UoaWct4M4wcjiChftInINKCL/H6XMGHvykLa2Ruy1ekCx3ZLpcoAfgJyvmq2KwFCItFPr/h+mm2cq8n++fbEnijquiF3VJSxkFz4XQRw3LrIeTSen1SFQDakvRNtROJjrTZpvt+KeKaKpa23w9Rq9onHqd0ENfEaTeqMNPnR6Vp9Xwh4IhYmEUVrYoP7+Qt5RuT2zhIDK5c/AeltPxEqizWaLCM5u3t+ZndRR1q1FksJLh1MKa+lcBTB7QhOzKWkHUhlFEC2A1K+IPy9xbkmjP0wfeFkbKs0dVMHB/wS9rjqif6U9yHw6JgJtMBrxULt0J/UQqXwtF4KtWXP9oBK77dAO3XyZSq1ObqSY82MVmk9HKZbgxGYKBQvZZHvWpQc5wFt+CgnNrQu9/+EPkwBoV4hN1cF+QhcwUum/sHRnFTqFrjNLA24OFI9SrjbaFOt2vE+cE11aTopC3otUZGdvOJTUNxOjZFbSN1XN0RwmBx9FEaMHdK50t/YyWKScu4xbLIqn8F+BlKZd7d9U5njheNBLxE3HCNALjPVdNRxVlhYR4CeRNFWXOtPgerSvkiPGPgMHRqpVSXRdswiD0EKV3s3QlgsHOh6bh16Xzj8uaBr04yGzD+EgA1XyA723+2rv4Gtbiuwrl+2+ThVsiYeBHT5IVqCkI4TjiUa24e+HOvdarlpXUf1vReeB0q7YBQT5nvYfssiV6rkUF3v4anwPODZsNwTE1q4Zcjq7EMdu7cXbbmU8mkwPsKBPGAzOFRObo4Qpgi9Scxx3ML67WK8Aa1WkVSr2/XIg2t5Z8Xyg5ok1Bx0D+Z22JsLL4XQTKPuyTHVYnOx5NWimQjHSxcvwG/d8zhMCvaT+eXvGRpSSMw+R7ZVeDq5su88ZDpnOGOj6GcTX0/FH9PWeGmNjulOeFnPHe3zdwfxQmQ4UsBobeLfT8LLo1BW2BsVeldEu7o2/fDTobfXraD+hudkjdUETB6xw2vwn95cxyINNqsLBDqoRO9mdyVxVCr/cQ03kiFtSEHqwwjdOzA0uZAspijanVsAbbj0Cks96OxFJlBjuMshgeegqS3yyI+Wde3xsvSvH2AjqWEzCsBl7pGpm1bvcqh3Z4Di8rsLMpNOPhHlqOT2UqxPCtAfTAMK1NjRJXCVfxGtWdTRKbr4w0qnx9Ulqvs/eENwWmhXLI0iiDJx0uvDtEZkh1w3dovLvCMkg1kprboKNgr0XLNz5+bxbmGP5M/g/HGbVr1tXd903EtVGND4SKn8TeeolB/XCvAl+mX00yx1mEnRdE7soGj0vlRYs5bdL/FZy7s0rEyrPQhAFZ/HugmmRSR0uabfHB59+ukR/v9iu8Lgfw5h9xXixoNxveOQ+dh1y80jmo8lOpzo1q72jvUuMb1dbfDpKTcoqiUDxhUTZh+6onKS6HTfX9xe95ozjPo="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000990 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
