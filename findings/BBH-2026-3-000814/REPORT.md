# [BBH-2026-3-000814] S3 Low — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000814` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [rime-network/rime](https://github.com/rime-network/rime) |
| **Pinned Commit** | `2a8a98fe473353b1772b3ceeb7b7d9b3a1fbadf5` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `RIME-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `9b42fc9c973d055659b6030822d0a0435ed083ace301bb73a2d53f158fdb61a9` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `189bdf19f0438fb1f1986b77febdb269d8db2abcff716f2994b02b56f9dd3264` |
| **Plaintext Size** | `1476` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000814",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1476,
  "plaintext_sha256": "189bdf19f0438fb1f1986b77febdb269d8db2abcff716f2994b02b56f9dd3264",
  "salt_hex": "44e9f666d78c2bb1c94e09c3b7894399163918eecadde9bbb853ae186da5c103",
  "nonce_hex": "a7fb788bb895d811ef9de24a",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000814|2027-01-07T00:00:00Z|189bdf19f0438fb1f1986b77febdb269d8db2abcff716f2994b02b56f9dd3264",
  "ciphertext_b64": "ED6jwaSII1mM3ffPbqIFmGjmGO6zSJZaxYSCI6IeMoVEk2oMDyXvySqq3+1l1n0DNSXcUyWxEZEqh53m1fJcUQQYlBrufcQ5Sa0q4MbhdGjGWqQ0FMXBpBgw57eCx0n2GukDaWx6ExueAshyX3Im601lxzqRzd7VzIRM+zlyTJLgSYHcT8b+KVq3KFXHk9+5cK+J3uMLP+HQtVjLisdLgWHeew6YQDMnliFQ6ibwLNjjVSYcYGj7queJxpbXkNBMutNtah26gLDnWAMq0YrVtsD/mDsO+E1MboK9XkBECYyrDNkmtEFI4kBR2n820iELlx7NWgZf9/JLvFZR90iuONxouerkZ9gbzIrhsccXVvlGJsGZ5WQPUOm2V7KdAyWYRE1g+b1vkPna0w3T10iABkzaFrz6YvzO2ffN3NCvNB7dC6hb2viiXV6B/ZZWIemu0g8ldXgNX0JT36cceDCklYrBL8yKezFNgEwaUdPbFJpGxQUByCin9CkEMXJgzn+BDjq7HtG11YFxXcKePAH2PcUvu5njvaS7ZcS1OPAWNK7MnU9eMjmybM9koGeDpOjsAVd5ImUuyG+p0CODs3qjMxdMukjcUWtMcddMNz6E3x4vGlb0y9zTHMh6Y1SNRufhULfxjbtXBpNBlHL/HYIgr99Aw6kVcSXDc037PS8uaFooYe0nKTqpG9ueNkWPo6VZPar8v6eSkxpPQ1qRi7styRvuiXgN1GH3Au3E2ZPPEUZmEGEMzPu1IoSjPESi7ZVt/55vxNH8MFH6LcxIQ5b1hWm+61FRWUHz3Ek6uogGHTVeifj98Pkaz7gocAQAORJlR10h9DLFJ0AurOQghYnhoOadpoY6wFOCXOsoKGUzjGOeVk5NUpx2lVgTooPPd6+FcyQSHc1xPGDSwHUd5wUtuWyI2FenI3E2Ue36LG8+T2wXbxz3ESlxH2spXxA/IA5M80bwE7KE4mRBkzJAFZNb34vfoW6c4m/k8qGtzbHYpiYrVk2R1gPFGYeQAVynkzj8NaRhe4eDjyX7btD2y9cyf8zfLCKaxtRVKCXDEpnawv/xvH9wCOZG0mIzOcmX6kkUKo+Cuyqh853g2yi9HbSy3qjJuTuRXgzrp6gPiMPjB1j5L5XF9GHZAa8xcHWnevgYDzkNN7ldXj5q5eWtC/5+OjCRkwKd30Gvg56Tzst1PgWdy1u/m87ivLzs3BPELBppH/D6yD9uBvbPJPG3BbpRfyAW8TN83ITBk9g9CTpogrHFE3qX7ih2ZVq4/XTR9TDCACdLGSJ52hgrqfN1Uz98Irzv5cxCjOBCVT6fp8vJmi3M+2fm9cX+LD9a6anXWS6RNKYkvLYXgbY/y0+G0nrfb+xMYzcc2ieyumjQeMRWWO75Cy7DSekzSCd2v9mqHKPoDf+WIva+tLmLELBxH6Utaq7goQUmzrbiGncZrNYy2cNZD5QAv+NfJ32D426XAkqq/sNO4fI+oMtKACcA490fCJLcZ2yjJzzSq3DwfXOTxfw1TagbN9W1xP62p+P9EAQ2n4uiQ3adgVLp9d+u/pT1pImB0jG9Vmdho8Tuea0G83BcwBRE+XAbfEgyEkkEibrcmKWq/P8zbrGkAM1IPUPzHW3LkpHn2Yk8XMCCoUp1clVafVoQn3t34gOs6VbdblPWQJNdX1hSZV5cNf3BF+dvZnT7v8ifESGXckv5+yT52sUJHnweXoVt0BkeAYkaUBxz0n7x+Ht1M+7XOWQQxcAFolDyiWK6fnKoF46O+aMpL8kxW5qRjpjCmJ2UNN4mng8LQfzGE2Y3x7jvxbwfjDUfv81z83cirRtyFk2lnqsILrTfd7TMUlprkrthRgiSvvq/Kgwu2igW3V6I/ELAI8CLBQm8A/IEQNaKB3mtZHnXjy2beaMrdAGBXiMZk3xXjZVIeTlYWAUpiJTYstBfdanx2bIjNqlkcg4QFsaHzkPuTW5i/cHSB54Ap0BGLumhq+HIKxAa6w=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000814 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
