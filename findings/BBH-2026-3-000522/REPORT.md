# [BBH-2026-3-000522] S3 Low — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000522` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `21f7e47697537b34f8706d1eb406110ffd276efb229b12ba4c2b996068aa46b9` |
| **Plaintext Size** | `1155` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000522",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1155,
  "plaintext_sha256": "21f7e47697537b34f8706d1eb406110ffd276efb229b12ba4c2b996068aa46b9",
  "salt_hex": "505b8e9c2ddaf6c7b43f7d557e936be41a757222c366417bbfc96efcb5c98dd8",
  "nonce_hex": "44f02dceb84697c759542430",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000522|2027-06-23T00:00:00Z|21f7e47697537b34f8706d1eb406110ffd276efb229b12ba4c2b996068aa46b9",
  "ciphertext_b64": "iilNg+7aM2Zl8Q3y136ti7tMzRVDZTe04UvoS30w4oyWZMdYDqNZglaEv787eIED5KbHMpfNk+9sm1Zh6nZ5o9IpbQO9uVntnzNs5ObjZeH/6D2wVsoCeXFKSqQeKNaA6fQHPXIjE9GFUeM9GToyo/gSEEjYh5l64rE8DZsybQz3gMD2DXCIiitxGxj64bOyO/01fCfwWN+dQiQS/2QGLiIK6ITpAbMDYWuimonf5GReJNW460BqvzItF6wK36r8QKeAmflG65vHC7qC3AHQ4H0FvBIl4nxqo9qMA66R1Ri1MT53fqWSuhtl76CeZKHFd3C35w/9raUwUyb+IBJ6sxw8EcLdBw2KZgvZH17RkY436M1Tgh185cCnk6ZAyRhwdve28Di9xqYlus10xXcClCZZ0Oyl5sn2D8brxnIdkGz5sAXoT43W1kjpD9aE0k6ZgMi1WnQ0HBEGTrGDZbFnggzbERu7QK28SEp4Fcnw7laTOiiMwwQDw2qx6eSZgK6QumOTVcXCshi+0Pimt0T+znzd9YUPEiHIGFB7D5qR5Tz+27WwYXCXTFDmh8AixKuWrg82NJtHHf8fUhaT9GhrzEono3bmjwdNsge7utXXO0amrZYsyaAu+nPV6rwN7mVsbarAxuJitOXL3ZyuaFV5Ov0FtWi65oXLnAn8S3+vKYZKYt2wgt36u209IykrZV7n42cfefLawle3pcESphoKdZ6kdXPhs8jcVDuYpjGQPmQMZyVHGJ0LypP63wDtHcHxXnqqRj1HHBI/HYdJ2pbsYrl36MruE8+nJvnAEEMoTpCX/ia3xrM+8QKZ9JbzFVSZajd4yPF4a7RIQJNifdLYGUa/JzpsQJWlObz2BAUQJHc2vXdnlgfBQomFl3NgoDHg0TDELYYRw+eqMyPew4rBZ5U8yKY3Z6eJrP1q0pFflK3WjWOAE8dHYvhtDFzbE4niUkzah+stipG3w+VZRI9RLmL2DPgdGbmGm7srYsmMWAV95TU18E3KyoSzP/tUirWA+Ld9gaUkySFhAHVqo3ppBpgifhWJD05qEV1tDbyWYEJY0Ob7ElX3o0UMs4cS33bJPEwZ+NOGHhmuI9W6vi8WnkxyPGBridHknP0HBDz85AmMTymzPkMIJ5mmCzPb8iFLnx+lfu4eLMPyZ//aKEG6PLr8eqjZTd3eZLzVP1N1SMKriOZwtWND7Z/ll1tin1B0GPFiplxSVhfcCBvX63zZLEIuCD2jVN/WEwjV+KwTV6MaJ0urQL3XY6FPiTr4k6ptwobYIdDy/MVGeWWyEmR1vQGKNSu8LqSN29JJLgRT/MDm9syF45tWEHMI+ApARry47PZ92E83JiFh5Fvc4Khe3t//3xAvKBMQg37NC3EaIyn+M47Xl/iiN+gSeKxW2wp5u6HKv87m4QIyNHXeC3sFVU2D3vq6WpFrwx91dTLHyV3v5S3wQYeaoQEB+din96N9MS2r+CQfcUPuZ6o9hGzsYXQotsAw0d5y8icFfKYRhrF935978n0ytUOo4ULrujSt19cBQWlU+aP82EtaKht8XvoAjw=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000522 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
