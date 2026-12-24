# [BBH-2026-2-001016] S2 Medium — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001016` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2271d685ff4248efd251a529797543a904eed641cf3b0bbb90a9d69974ad30ff` |
| **Plaintext Size** | `1261` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001016",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1261,
  "plaintext_sha256": "2271d685ff4248efd251a529797543a904eed641cf3b0bbb90a9d69974ad30ff",
  "salt_hex": "bd3094212f178c706e3a5ce144f711a24c4c8ef28bc2bb1c17db9cd686bbd682",
  "nonce_hex": "5945c31b8506970bf58d6add",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001016|2027-01-24T00:00:00Z|2271d685ff4248efd251a529797543a904eed641cf3b0bbb90a9d69974ad30ff",
  "ciphertext_b64": "nOskSYUia4ERngtDJ29xJCz/Iwcqxsq+wDAEylBgdhAiX27YQMQ820gHLl0oJUaeJ8LewMLpXMoaBytGSr2fHdgt6LpwgYYXSyGDqKVh7r7C85GEZKofhf5I4XCPbeAUR4E/SiwKaks2P/7QzTLDxMxz4Cu60m9svXTGVFi4zwuUnYulOM7V5ycO3mhcy3syLmBog2rrcVTTLrYcmMG9xPBv5IMOn35BSDzEvtO7n0vT1zAU3RC3tztVjYsGK+CY1jz1gknQEyfyNrVYgAKuJl0Ph1mdF8mYoLN3Tv7dsPWaWy/1bklqgZS5rx8QF6VFZ0iGXoULGWiSitZSvUySIGGJimRJrE/FlJb0IBUpoCPUCC+xziaoZp7JX/8bThHQf0YOL4c4YrwL8uWfnahuBp/WpOY1QX0i9qPve0UqzOCdgfwv8Uec4gj5YXgAGUbcgynsQDBTlMGGvqHqx9X09MQoDxx8b42KwxhcomFsJy183BX5/+BeMGwbKbT/jrdoJqqn8tvh1jHc0Kb3Koj27zh4exstFFIr2hHVyODUA/PoxrnC6yKdfNJS9bj8MRXLIBsNpZcl0S37cbNrhNoy2IdyuUK0D/RWnenlHMPU9U6F7l9naHQSCB9tjZEv5OYKuy/vHqt6NpURtpn63ZlkNOYRE1dNPr4e1ewwBVObeNpQyJWSw7QIq8lNGPqprsJDAujkH7ed0I65RxesUJ27W11YlFGBm/e0RQAOADpq2gtbe7GszvutANx3E/76NJo8PmupYWkbNmPvTI+cxevwNqE2zOi9ZZnTXsuWYaZq0l+8Vls8CUhEEUbIohGG5/XXn5YgMtEcpJWjmwcnpu5HkseTbGM7cuQefY0BbK1/93Pluu4VTpfYZPwaPfADp4NP73RphV1pM2oBinHpdRXeGdhhXmLofZH0gvtbPlWmWI6pBZOAUMewQRA7fiQcBDU0G3shtw3rBupV7YF3FYweieAV9oBGOc7U8vmQoAXfwB5p+ZdDNGyYPlCjGrz2/O/AS3aKMVLTPJ2BEvSzrVPPEzkkcoAhhd2bqArrId3Yhwqrvq2aqJd9vr5ktr3YUiR+cadkdB5yVNTZEC2e+ODnUH5iXA2Qa9/EyGIimn6NIrUGEXdb4MoX3Xfn17G7/QgeHsXPTDHzO2EEYDEfTjxfsjXyyOsTIijUXb8Q8/wucKh/tUEV2/pzOriwSeK9bce4/Ny7+VhvEg6VDXZY1ElAYMTLb+7O7Rbg0krglhEzvNEY2S/M7T/FKj3K2PBC4n4MOWBEaVcu/3RuUnzXrvxUao1yX5SP39hvXRJcUE/Lh9x4ySixg3VXpseY5/AqZCKlGQdsnW1Ou4exoKGUbggnklkx5mjTpfUQ0qk1sCRi5v6nF3yjSptPIcssqoFe2f2Uazp2dppYr5m9AQaM9xcDbhcIBt8oU4kFqorLGFBsr0zsr8oHJHyHw03OjmsI9zqwQ/LIf/RrFCUYjTyDOJatzTGVufyJUU8YAxcHLN+uIg/cPAGlacsO2hCfGM6LhIyMUmqQ7ijDrpn3iXkrVdQ7cDa5nF8tk3FNBK37kuzxUYuEL1Fl/JqNyCKu61p7cK+WCXVE3dTxsoklkRxa0itXF9ZkBTrlXAzYdnVbWRIyNCd3WcQn3UMUb/5r9DEtGPuldk53V97cbfA60DS2+nxa+/cOM5k2XD3qafWUHgE="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001016 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
