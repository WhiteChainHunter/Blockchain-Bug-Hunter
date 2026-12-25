# [BBH-2026-0-001092] S0 Critical — Sealed (`QUBIC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `qubic/core` (`v1.318.0 (Epoch 245)`, commit `9078b911e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001092` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [qubic/core](https://github.com/qubic/core) |
| **Pinned Commit** | `9078b911e31e4d98c433a81fa54a0eb87ee13e24` (`v1.318.0 (Epoch 245)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:07Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QUBIC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e23bbde50845c526bf70f704ea9f4c69ff5856cbd65f71179bd556b815acf6a4` |
| **Plaintext Size** | `1465` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001092",
  "key_id": "QUBIC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:07Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1465,
  "plaintext_sha256": "e23bbde50845c526bf70f704ea9f4c69ff5856cbd65f71179bd556b815acf6a4",
  "salt_hex": "9067ee15c55f1d4806b384d9375d0152bc8d7a02800e201a6354cf7c54da055f",
  "nonce_hex": "edd3795bc54251b5aeb938fc",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001092|2027-01-25T00:00:00Z|e23bbde50845c526bf70f704ea9f4c69ff5856cbd65f71179bd556b815acf6a4",
  "ciphertext_b64": "Y3GRA/zXcJXzTFC3RGmGXGiD3QGYMe9vIhb1+Af9o+loQ5NAtkBZntimOGZuM9Fyu0Gxw4moSLkmOaGdzzvl1AEdaqUKnzeWAchjcina0p54cvCpXlNcFPmAIiRPA9yPCZBp51aEW7g+8i3lGCX4ioG351k5x7AP+JPYfa/kGkXz+wTKvmTwmhmaR+ACfd4T7oM4V3O4+MxHe2RTBFLw++rcKRuyl42SrwTLvJgl+M232j+kIGiCa75v3wvq9Jq+wI4PuDTlVtxO0V79PxV3fUYIUtCUEkkog/ryPuPSPTENXlUzqF4wt8a9WPg1AChkDRH3Pjm55izjSW/BxHdRx7xvYMo/eIvdsHt37behn/d1gzbdlaTeE9EOltWlQvbLWnraCOWsJoFLISrsD60IP9Ff1n3R5a1TkjKh+rG91MkbjXAfoFWQADbHK3Y8gyKxVP3uNI8ZavsEV7OWtFVaAnaJSP+XQOT6nZF6LhmowzeskA4YIOt9mR5a9mtXa2JDtUe50raor1iTkM6O/V2WBw1YTRs6uuoJtgyLBLYm7zC65ZRMT9arHW8Okk5QAfn6O8/pya0MA94bK61v9RP5WpgbX1Q/uDAUSLOG07fh3cnkm4DyLJuIifd7yntI3sViuQy31uXtSEa9/s51XsycMYyzubOLK0+kz/Rba18J7Fygwd7fnHSA5MgOQibtvxT4VdQa10Nj3S8T6JMPCsYRHZGsaqnWIJ/9DIeggEasvwy5y/wYAjJpxBbuSJ8UQGfanU2r5cYfvwW29xVnNkR50gFnfM3RX1LZncDgqu2Tqv99XzU7T48hnCy+kIJ0Nucb/cYnWwL+sv9OIs2Jf3DXpCOtJG/hOie7Z9RgBrI7l8xGK+noj9cO7Idb2ZagNPPgBeF/U9yqW06Clj5/I7E9Pa340IzMkPSu9J2wS9zZnnhmTvgM1ghvJvXoYj8boUaYqHQxXr8oiEMzI2UJvz0vpwRgbdThNYYHW7Nu+syUxcxGBsrWKXmTnKE6VRbm7jaVDwgHIv98ihrki7isIUD0XlWW8/1EJy377kEJI/t8b3mu9vvJ6NWJZKZ1l7owXUsLS5eml+XigxtxB8aZcDz5CjjSv68EAKJP1Nflw0vsC3M2qZGhe3xYPkTabfdgxmnohHpBo2WGc+RjioyIIz9FCRp/ExOgRJgkm22Okyg1LoXAP0nja8eX50Or8587IVus6XTQVd3cKxZJC8LoKepgyV9V+QztUw5M/KibNjaLLI2q9hs6s5Hh1Y+DtCWDPOBC3R8hDWHKkVBKynEboVFipPrdSSW3ptz4Af+k4cYTg88o2FgfQiJ+yb9SNKtD86Cxu8SzKDXd1LZOoNiMKhkHY7NWGTcX4a8ysuV9cVvfvKsjmO3KDpZNBZW/lRrLGUkChB1xBiPn+nn+PIi+LhqOL5tYnu1+pHjFNbwHrWsQBcYBdzp91qWUODQv+0TjKkUrOk3eI2kxmImiNYuKkDvV4F1uEMk/hUoKJSYtQwKiVn/PPJ/N5d9eeQY+8MlzyH61PUqq6/edk9kkscIvsUJpM2YRaqcDLPW4jOPTY2xiJpZfbNME8aSmu8/SxdOvk9qgiucs9gNxyveGiEbbMy0+6+swE+iFFUc4Ue1Ur9Xv8oaEs+2HgNdjqMFjZkKHvFxHlU+sC+A0QTW0tOuPA1HO8alVCF1Nt3/ILm5U50OeC3htQTy3uKSs+1NW28byvK0LFhvc9zeS3La9kuwh+FmsYYdd+nq0saAA6hxgX88GxpJLWyB8YpmBngwpJRd7Iu3iId37UlEibP8q6RatzqDxlZUvAul2obvZ9tSylgz0XG1rpElgOiqDv4XcEC+76rISaRNfGTNkxolvsumIpwXfS7pF8hpFhCeHcb+HDpDQ3RB2aIGpkPfEf4N/5JJkbK6ikspmdmlNKYPK8x19ZFGZqFZ9b+ubXOH1oDh66Mj9v85zZTCCIf6pcXc="
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001092 --key-hex <256-hex-char-QUBIC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```
