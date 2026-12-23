# [BBH-2026-1-000730] S1 High — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000730` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2f0a054d15196d3ab271ffeb1017cd81daf851beead955e6d47dd362617cc567` |
| **Plaintext Size** | `2700` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000730",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2700,
  "plaintext_sha256": "2f0a054d15196d3ab271ffeb1017cd81daf851beead955e6d47dd362617cc567",
  "salt_hex": "ca82de1735868811e96240a61da89877225b51d76f866adbe3208ae179493460",
  "nonce_hex": "e97b7f065ed95e3b2ba538eb",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000730|2027-01-07T00:00:00Z|2f0a054d15196d3ab271ffeb1017cd81daf851beead955e6d47dd362617cc567",
  "ciphertext_b64": "Ewwrw34/Eh5klIxSjwpjtszu9BIM5zJ/EFiWbHU0GcRxmCZKw7DJ8hTN/Gy+vjr24seAcvDHzcZcNVMR89pwtfKCQaD6sgPIziYdO0K8toHftk1AP019W3uP/D0VudUFV/DvulAEJJxCEShKWUMqTQKGxBbwWb5v3HO8bi/+vbGKb35bqlcnpKdRBFlcey6EzeeXRoG32SdnNyMQxWOed03rYQGeBkwHlyROXFPDxwV0UuY7FdkuCslGMe+gA+gBD4XAbGgXncRvcfqD0jjQdUf0cNAIQ3qsIZmmqbi/hmDul5CgZBx5EAqah3HCBtCQV19NxQ3xgELE8rgPtYiu+00IkHhTIPspYQfLIo5j6Y7N3Tz/+ZLccgcu5mtGMquVHPEt61QXvA6nWsEm3++hT2aagL4UNzwE17umLLJ5pXm4osU8UGq5BeLWgiW3aq4UTW5952a0o/UV48ENHfDYwYVzWW/7h5E4/FV6q/9kV5baCWmxPXwC7K23CKMrl06ykT1zc1HULYPsub31OIN/45LfBuJ44JHDhaEXDTWZb5kz0uUQ9jHh3bSB/vy5uqIsyMQMC1TpqLMEkNlmr0qHmBXRpuJXX/0JMGjBcXxGItBsIu4Lnyp4pL8Eb3upsINjuCDtEcz9G62k2HbmgYgXTI+tXa93qv2hxH6aJkkBLUH8Nx4w4IMN5fHfUbWhw+3s2QvwvP86dPr0nD+sS/e3lVqyl36kRXz3MLVgQUkmwXE67mLy6/j7SH43iQCvJxXEBbx7UDulb6ssb2RE4rkypq211Humw4inU8noPMO2UcHsZKLm5W3TGAgGZbZ556GHEcqFq8g9g6prWErb+Z98hNqHmqfNnpC9MjSK0fQsOA86k+vEqsYAaDLp5bxU6xXXFIpbuNIdGwDPyduFr5tRPixid1nhKOfW47m3KcNa2lDd5KpaRJDsnIMYFtnivUVKY6c6GMUGLCXbUexD4gv54NRRJr045oG9N7nlt26LdkFJ9a7rAzmhoojkw33G19tgQoT8glwApG9aJPB2Y9JTC/mMHikW6+Aw9dKZ+iXfeen1oLTOELLFiSP9l3nsaj9ZO7768X+fp7FpVfK8UhkNMZKDsSfYkjUxZ9xsAk4t/hj/1MVPwoDWZ3SMc5kBnv+hyryMSGAErI0nCChHQeNs5pNUGLHFoTfWoo6x7wUMqt/Iv5qx3NrAxaLoiys2JH7ZXCOoLvaarNPwRQtYeh05ul+gPWnE0jPTKtQp4PXH76BS3MS4+WW+PRpMJPXOi4HEe4g9okVu9CYREHZqoeHkTqPf+9jxYa2By8cIU1aSIPsEpcFB8AHIS1VaPN3Mxbh+LDUlZ2lI7uI5Afu/+FOV5jP/Pdycd3PzCxADK9fvUHIDYwITQ/ttOWcPMR3b4IwT5tJta4GBNBq5U3UXjmp+sCwKVfeC7AfPZ03x0qWctuewnUmg4qxCtefR7baWmytt41iKVYn5FoUUn4XcVR7IXJEyMDmMnYKdgoTj5VWCdGBtQ3qs8R/dLfTbDqcByYi8Vbmb3FPKbuHmE4lY2KISwMVZ9DNfCelDAEp3Ud3rUxrBYLvnMYrZVHbR9WcALi4eEXXRkVRoijPxXPlFmwwpPFL//JHHY8HMr/MTUY2xZuGeJtRVg4+k47TGEyd5W1W1DSrb382xp8grDVyDS6IzELUQJJxB/AgXev5SmRuBHIgdCfnyp2whjEmEuCCUQnUeQCLe/VU1VsMyDkERTJJy+4kjz355yBMQO5bF1BGqdnWObEp0U4EAe6AgQJgtKFcL5S50OZ1g9g0F1U8UK0A1kvoHWHRwDoR+ohlyozNL/QnXEqVn9FlRCPuEZ+DapYdbnhUsbaisUmFiVj+8wkLUwM/Jm2ztvvr+IPm4TfcXGE68XO57n4aL66tF6EmD7s9ZpP2gSvpT8YpldKVHuw2wasZvcXdKSS4HQhqoux95YMJukCEqA1t6+/USYHXJJ2dbI4Rc6FxnJZPfDKSj9Y08mHLpG/yXrxy9ASwF4PxBz6aroByIIwzDNv0Nzv5p/YUYo3JDkkZRU5mQ0Ab9X+Y1B156QUU4EAoK0MTpaWni4KAs7FnMKhzQi53YAQS6deiac16Qh+y3hTc798f+slL7Zq8lmQ+0jbS/uaxrEdXNNdgp5ZMqoflBoYIr/6f+zK64XY5XyPuKEjAnDSxnpvl+LWwrz8j+7IGtTciQA+37QFONse+fmNnA4Juunm05BclC+UnKdAf2GZljkLybqs78xxoMYogvrXyB5HAkx8Kiw95pBwHy11jlsPfQpL3Gkk7rlUhLZOIMk307a3nL7WKoCq+dWGnd9+S1fXr/zU8YYb9YNlnHIS8NzCPeE2ymPedZBaAvnc3AWQAWYSrqWgLo51Kp58Mm5/PCX6Vvi05UgcTtWEe2h27+xrazIFQjWX2fT5r8W+QCeAPGxeenGmTsM4gxyEKM+gdqR+intmk2g8uatQ+pVDCWzJlOQakAU/pbbtj04UWXbnvI5VjQQNO4AnkrdZHtIjP/DE7gTmRgT+Cl3GPrRO45mu53jcJWYVx9udCRhf3H2qlZBZuuXyJteXKm72doZXnvZ80EqchK/OYgbaCxWqvXlaZrrURi8/aAealDkBcCDCTq77/zQlr0ArlPM1n1jRppZQKffLz6X4A9D7B83Zx5DXYM1XjX9X+u4UTI6CEqIB+7UbWRbsJF4dMDIR5NVbm16MyoIzTTRTMNNlcVEsKzg1B7IW/UItX0B0VK8QSQiAbUFw7u1GLR+eeTw8BWa8W6PRmLlutdysFsmNedQ4V89JbvE6dQhuVd/PbycjuCkItG7VxQFF/h+tir0MSzMlZYU9ZuAPTQhvp7Xt1mpOfgQB9BzDseMtWWB0vjpndF4N9UHNG/oJuAob92BjA7epacCk6dItDpH19U1wCIRSn0IKZNqGOlDMKpRZXP98/J9FuZM10McuTzoIWC2jcrpXmZj9ztIcrPzA3ojVG8tV/HmyeavtGS/YxVmJKumXP2l/rIrlaDuFxdAo0ofkLGPFpyTHcN8aCbr3o/2cDkOKUb812no2/ar5bSYfwieGLkJ7oBj6W1EDF7e0APsVW9si4SNpCyigQmXlygUXRG3Iq4F2uewP3DgMSEOXdvFMFYosQ6IRLynKl3Z1QFJlZwWyX0eVzCiaAGpDdRWj4T7ZpzEWYXawBQWfEbw5euLfWMObWXA8nxx20Pq0z1cncHGIgMf770tJhTxggRbXz3O6sxSAoLFmZVF7heKJdjUv2MKfT14rB8crvMJA1nQvm0DfZyey1mW9pQnW1OSN8+OrNF5SuHt5i0iAYZWhujrvdpr4f9B4RqhKc6TZWSSm5GRO/c5r+uPXEljykQlQS6d6D7Y/SsXSDMigHRZjAX6op+j4j1dO2CYw3RHK/6PMPqxb+1maIwpN4R+k8fDtwEqJhhD4ScUDWZ5f+tWLfmXz34jM53ne6h996Q3l6NNzpQDRi5Hl/ghJ7TUUkjpA8jD60/iRMwLmDnSKtxmbKkSvuBwFdK0K33ryfdoRX66U+gua3KIAnDRwktxswzOG+fOMbQIOhgWYFjGbiMOP34qAAsVPMue7b4Ko9ON0cT6mgwjIcEbb+EXQ=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000730 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
