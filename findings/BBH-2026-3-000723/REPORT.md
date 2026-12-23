# [BBH-2026-3-000723] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000723` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Quantova/Quantova-Chain](https://github.com/Quantova/Quantova-Chain) |
| **Pinned Commit** | `8e5c22896c90fe58e12c34c9a389a3402f2ef4a1` (`v0.18.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-qvhr-65c4-qgfc](https://github.com/Quantova/Quantova-Chain/security/advisories/GHSA-qvhr-65c4-qgfc)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTV-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `1279b40e19d47c57c3cec025e71710b56fd7b56ad88a17475cb44e68feb4bc34` |
| **Plaintext Size** | `2183` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000723",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2183,
  "plaintext_sha256": "1279b40e19d47c57c3cec025e71710b56fd7b56ad88a17475cb44e68feb4bc34",
  "salt_hex": "0a5fbbffba0c91bbf6e6699b2416f8d5d2d1d1667a57ae8ca9d1a87a99761ba2",
  "nonce_hex": "68755bb0ab88d0d8677fa63c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000723|2027-06-23T00:00:00Z|1279b40e19d47c57c3cec025e71710b56fd7b56ad88a17475cb44e68feb4bc34",
  "ciphertext_b64": "w0hLBJ/FH23IScrVUzMzpGm62k/0naeokv61PhzBxPM44XxERGGgmRx3eaSayvTohLlzzXjZJk6nV5Jf4AEZMK4LIcDBwsiQx8BPgdKw59VgV2bWQsTe4sCTVk2A4399KUNYmk5SzY+5rLVJLTLYO+Es5rpJkeOy1CsgUnGOoyPO77fN+VL1r3/CemR0gOdwnuEHySsQihvSffzjshqs42u188HuGilBlrS4CqEXR6zxPBOKPzbKRZ3IV66SJh1py8QYSh60Q6h2zPgDTd9FxtYJY+w3mNep0/B5FlQMme2aibl8KOrRpnZyk7y2DVw43zidPpK915QQEbXr5wpXSMtb2NwoTSw8N0RRtlM1Z9uqZpGCuWBOq7HSYlvRxndyj9GqWlEzuofygFQtNNxb6X8+32ygfl4C1M+a7IUtGCOhS64TtsDPuSAhox5fbIayXCVEP2hQuieRBMMSSgIMbsy/E12E1rTgNqn1RTeXzrDkBIRGpySKT0EvcWdR/5lwZIGYd4+CssYfJnUGa1SWlDwW4Q34ASm5e5QxjPsV/BFDWGpjTWou9lVch8u42obbsXYaQbpOBtFYTe3nkggloyTDeCLkWf7FcSxmO0ejUiDOQnkquE38JWMkJcX4Dv/0K7rnTztNDTgqBNPUNZe/FDips/lqWRO/z9ydOhiMwOxK5k/k2+0fxakvQqY2x+LmuJsifBOmuAB8v/nvDRexmOQBjFfTrQZAqRs/VN04AY9G3FQ4cIf5gJdwbFpWdcZl/9Key+be25a8MyyzrvhNzM5Smxn9M4CHt2bvamsAa7ZjqJocMvXMPfY1RaUBjph/AXBY/c0i9f1nkXeTOwoTvHx6yHVcr+ZrZYV8ydp733Loau8BeVxtIN1SocUexTNvG3xmoVE+g341eiqDF8lY4M1RUVIdYpwa6i4EVc/DluFFFXYYHsYCuv0/OayMGWpDxTOHK91eBJixrBnNYSyS3nYpI4As5KV7ssDF9nDL77NlAIE+yMDu+rVc8t+GoEF15Y3FSUaLTR0KBkAl47q+BUv82a0TE2marTcB/+j+dt4FpL8ebPEFT9RpmfL+8U7M/HFn3lEiqPOqZkJvD7WOtcSCsHaSphqCOHFJICCw89apfu9IxS5tlSpFctIOl7XXw9pRs4el2/q1TAda9EO/J6QK4SFB2CedFpBLnFwXmv2GSREl74rdPtGg0L6u9AmwZs13DKAD3JGLxu6DAQwDIWiqVWITMh35zEtpGNOg/u2SnCPR98dcijOTQYQFsgYd/hZX4A235SDe3ZpRZcN/dM8omhk7FrEXNqYtpJND9WFE1zv3HE+xPU9IhZeg/FqHKnySI6yK9hU9ZgM9faYPPbUQTcx7ehV2ayML/KlXFapKItcn/32+5gkXezOO2trEnN3qJ8CWR7pr9fVc66E658p8xobbTnYNYhkpOmTjXrAf+HgmGPCdUK5yLsutu5QENI3CghveKfkEJ5Lw22XLoHa/qqodxqMPM4OPRoZgF7gTAho4M0/gr3BPXPAvFz59Qh8pW4p6KJoK7Zr35Se2Sm3WuCPH3LgGNuAAAMLW8wPsA0vzHoMpH+mPCDK0bNIOHrfqFdKIPCW2OvV5Fw+jPOdRfZfo+uZDO2lKmeUMB5sZ/b7SyoiZi/ar/0M+3nPcBTyJUjUyjXB5k6Bc3+GEsfSz1UJUudaQ6MWV+AzJLMeZuYw+6JkI0MCo57+z1xYQnaJ3eB2jgI1+lPQXlFsaX+WIVemMxN5+KTNmomjHTmHBh8TLFd5V/KWy52CjfTKhLLPd97ErQtWexkVfG4tnL6oc6kl/96OakFsszAOGAZA+iMtaLD1fce2/pvNuX2W8xrNpEgE6BytWMvUfa0xgIytcvorrptk6Ef7EJy3Pghb60lYrtfVVxvZelPbFm8dNcUZJbsfcFFFBSNc05MKD68Kd3GTpvDglAb3LwhIP05V//Tk1nFyzRiXPU2KVnugRRXp9fdh6ti/4Mqop2icD/CPECxkmrXfA0X8U38pABNNCQqsiOGLDUDCIxUR2t+7mc32D22Ww+JqwR/YA4EB+gAue4Xvul7BNc81MVB6XT620Ehwf1F8RnwG/l6R+GqwNNt/ipHwpsjWpR2JVY9sJtNt6ZjvCDg+1fzVOj0iw1F638lNGwIIrdOKpzYwdtii6WvcRHHTFaMu0IWgei9+db89cnVXQbTZmQU9g82KHX5ot+RTR5oRZIsavxeR5t41cSkl3035WeXbMAMWUqn2h9Ob2EL7BiSTwqxxV/OtPwuKM2OGrrKdznOO4uXmd+zusyw3lBr7f4JRBkNVJYKcmj0CMDaFObwCF12nJ8yR+Ms4WFyagibK4weFEgjdsx+HF9mXCcxISrDdtXfVWmyVwlP9hDmTDzOgTa6QpNnUXy4LB3oUj2chlNA2fNLhpmR0OIeYwg6uAXii/oWQQ0EMlxkWRvdbhEOhFX1OlGw/K8xhNIB5+KXLSHerRJxswgRlbr6UXPbYZAHd9SKO/za9DISXQoA/TytZC1u7GgPryYpG5ydzyDGhPNQk0ZBBekg2OjGDSEvMS359/Ez7CcF1mkyd0PAphyZGAer2vunKEVa5DIygGi73i/yAkUZ64jWodHibNTZ7/KebR5UsWdsERteevfa1i2dn1xVWo+gBTNGSVKNhhxVLnI21dI3F543C3XYvDXZaOoIYYYin7kb/cP+IMCOPsURSdIeb39jAExB76ebhM3Gb9WWAx8QcAZ2HyPveWTkX3NcM/XWHBEuoZER0e0kAyiloXFY1uumC8leyli56XOk8PJWQKOzpxcn70xyiIN9GFF8owL+CSjDpVcCSwlJYLsiP2M3xxBFXvTYcqaMbDflUl7IAyAW14QHfiEZ0zgQ9iVrre9Tm668FuJzRs1aT0UNfpWfD41Je/HWW/BAGq/oaJ"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000723 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
