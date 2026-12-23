# [BBH-2026-1-000325] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000325` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | L1, L3, L8 |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)) |
| **Disclosure Window** | 31-day coordinated embargo (Sealed `2026-12-23T06:59:38Z` -> Scheduled Unlock `2027-01-23`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ERG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e3728a33568db43a9b53005495f726ad4278678c4c7e39c3ade7237324d5b37e` |
| **Plaintext Size** | `3822` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000325",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3822,
  "plaintext_sha256": "e3728a33568db43a9b53005495f726ad4278678c4c7e39c3ade7237324d5b37e",
  "salt_hex": "3cb4ea014c543d79a1d3f2337dd61cf47a4a72150105d2449d58de94005a4553",
  "nonce_hex": "7510cd43272958c8ea968e7b",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000325|2027-01-23T00:00:00Z|e3728a33568db43a9b53005495f726ad4278678c4c7e39c3ade7237324d5b37e",
  "ciphertext_b64": "l/e21T13K1QapAZYUOUjH+f5+95zpHFmD1Z6o/nN3hov+Nc0Ov0hxEHm1/dSPlnvtoxLrJs1rgPAF38pMyK5DLFppr3zqve8NwSaNzEEXUOK+EXlHIzVhYn1u3QY7syfUlSXevVBISMH6+QGiQ16tJgoH+B7DNTFyocZUFcmruAlxV4AsFT029VUDhXuKUfZO293NEbpphLrydT0rMpXuBTxPTxNDZychxqZW7HZcmQd9dYvYkLzb+RonjTks+VIGeqIzQPqGftGuFBGCmKYixGvfO68JQtoqBCKG8RXfHcpdOy9HrFk9lcBLRfaf1xRsVq0zH7mGLaxnZ0ZMWp/yEYBJUzozimTAvlo6DZhfXZP/nr70hbPTwi8y+AV4T9M0R16PgjjgppX5E2xrKI7r2aa38KbPxLlzxyYu7ATVcOdB0iOriDe4Aa0kRHmMhoSSPBvRukScU6iMRK+hBEcP59dOG5MfDR6R+0B8cDMSoqcwmP24b/e2TuBbVtMD0aMBPFL2B7rYMtpQS4G53LOI8lGy0YrIy6ezCw4zIJMMJ84HAt02/JtSruiVjS2ZbIU60rj6i0asa19R9M8hzrTmhwZ8bRKESwUUyxBcdoN8CIIXeuoK/Oe259W595AEBgEX5mCc2hDW1/gp1fauUUAXKUWdQYMoVjN8GhU3pttmcii83f/6OyLEtI6R/vyy+uP3Qebom1ANIL7r2j4a0Me1W4cXYYUz4RJ3z28GEFZlhmFXS3VtJjDzlbIT0odYXMkXbNNFbv0hSQhaiRWvbLttcsuoGlseQuyLDXR+WKqMUh27f/gsl67b7xjZk3fMQN9qq5d92jE/jzDhh/zI3IxZvdW6X41lMP4+hLl8jrwRhL6AKvEwMsA6vUWyXBC3D61tShXGEp7hIorLhkZqYe6acE8fwN0nH/jGJPQYdmVQnjC+UuqQ4Nx2LqETZ3Zl8viOSwiCFBIDMoZiE9Kt0aLnXi7XiirQiY0yCmombA3onOwujWn96yEF4JeONHtGlskHR/w/8gnTU6poOSLQ84Tkj4n/S3vR44BNSwI7h2Zr6cD6wgEho2tvB2sNQ9mWwUVbe5k44wlDRvisVCdvpni985BSgW6XXOwt7FfEIDwK2b/vv66zWePsE613JHDSS3iwNg6IpY0UDjnRY9LwfBGCSMEealO5/MTlW3WMZSVnswgAJhrrcu1Kw5IBtF6iPLplVc56Od7pyqMk90xmAsKV79nvpk5dIQG83SEvIg1eMnUrgGzxR61C7N7fv9bTegI0lKa7RBMED1SATxE8e0lMKLoJsXOulj77jknboBsM3Nih03VA4Xnix0VhmHVVRR/Cmp6GM3AhjZ9h4gCNiTdhksXq/rRRkuN3RfaHbjjLIVD6fIbTufirv6IvIIrulc9GHEyW5qKQfMH5tH0rH6lo3LoAtle5ssN+jPNnz0agWXj7DT0/lAIe015dFkfbBtpAplCYDtqxfD7PmIIcK1bUMFUXsfHLge1OoQoD3qzdLb8hniKfBoPFqTmGpsXAriBEtfaoTXTxjJ7TA1xGjOnj5xr9a1ykQ+fvwcDSiFCqkkjZF1yDnf8DjPjiuVW03o/TFeOV+VQZU4nmfcIyBMjTjAa5oMJK7n4AE4x2biZv15vTgBLhAbxPae4e0j9pJBtfTex0d3RwWHc+jy0RrX/GvyOuSyjV0V+cYtAUj7vrv6udbEJdQt/STkoyrPOfte1rLPoY56SFcUKsS0/wrAZdmPDPRts8gQ8ONnPnYQL6VyfmG7j3jH/Zy+Fyi5oVX94O/00D0HK2MgjGQU0/e0YdurizhM8krJcNmxZN8F0w9CENDREIL5/nSCg5aLx1vZUHH9pptAiaWUaT8f3WjI/m/WLqo/ePsN+j5LWq7No6wjOghPbA9zCNMsOfTV/4cdaRQT/RQwCp9PwvQK5bjlpDVWUrXGOPbOrJPwZ8AZSBPW5qmettxddTSsMF4zYxJIbLbDS1ZuJYY+bUaBiWMzbgDbISl0gipks2SKVD/OtWAyCuwLO7GSblyOBYkRJ1dQHReMdrjO7oTFqs+SkJrBLwkSbsuvjsdnRF3U5eDHu6wXr9kQrDyCEiLXerDnceWY099D+W2NDdKfRNevl0KhYxTriuwuw97Lwrijvz86I209aPTizp6p4AtnPZArlRhOzx8sV0qcsgxbmwH31Tk9HiT0BXVCoSQZqaRAF5caPyg7Kzt6QF8aOsHfMTZpxJiMfWJt7qigxXt4P+pS9ZA9mtBGxbU7XqyJWgqllHxBgIfKksQ5ec4JQzo5G3If48v/PZEb/G0solngWckvFjzUmm3OKZfmvV/l2WdC2z1/ZPMCoXdybVVJru8JWM5MC8T3rbvyQdu/mBlon8J5yTSDatcaljSUL3IVebfu3HzYUPJAcezGfZ9w/Uc0KeOnZu20MGT4hoLYusW7fHEdnVLMlJ7tLHzPsrP9U3Rbq1ITyxCPQ2kSN9CSsSHFuLEUNg56SUy4LgwXNotA8/jfS/ohNuzi6q0P+zck3G2APN+emBC+MlW9BaaYyVFzF0iPolZB4z4HhnNSKscsD9CFQx2ECqnbTu3X2ixn1b/h9t6+GQ+XyXfUvFjeX95UnqTI+Qa/50plUsWC8En83fkY0Zv8Znb3wyYfeRXQfwGpy3qb50LxuZOd8WWy78W4e68OR77X5K02kPOZTx24mxKP9FRcmNaPbvILEEw257kvO5jBjIXbGu17cmra9mjfgkJoPYZqEHLQggstqMzfQrkpZGC2kdHoOqWl0sycFgboun3atPTR2ALZjRIZlKucDchz4ijuMhCP6KQqLl3Uw+aAVoESDTQvZFBFR6XkGUDIyxRiTKfmwyxA0uR6FpjypCLocWvbMdIuBY84mWg9JjzPCtLIOWVbZMejhbR+DdRd2DP13L1hpBHs8Ca1IcZ5Tcsvz6i36eoQCFrq0A+Ov2cWKL2tQ/gZGRzq3CbKNEMkz3c2pj8+o2gwaepiQ5MhG3XVPwKm5onRIp+yjTgPVqKvmvTF9yNsqlBCSFQu0ivNxUnBX3NSW14aw+NHDOSHC4Oe/N4WbqjctRR0TczBb/eIQiI0ukbQeTHv1Pv4Dxx97z2KbSRgXVndkpoVVzSriqbhFonnISwjMcCWKpBoOP97ibY8wtx0/cDkWzC3bDJMkCdyrnOi9hq1Q4fvMvfA4aQnTmWGKV2bjEQ2x0aC6PGaOmnS1/v6PUmCrG0VpR7+O42rJPoeTUaOd3N3iFosMaJm0W8ym92ZQF85ZjgIx2r+ZYwg+WO7KG6SFT3+HLkabCLv+36pmmgRioQaUyLNN/7CYdyVssMq2vUIN1JCj6WCJHM8aacr6/37Js+8tpIoJT3IHjSu4gHS1juqXrl+8PSICIXzq89faslpllg3FmYxkZ6kn7+CYDMuwMvuEbx4rPiaBvf35ML5MeNUmkG72JF8hf4N48rVo5tEXhC8r68qbk4ZFOY8CuROZpXYxnGg9Se8ro4P0Mr1hL/1oXn0C5oTvOm9fS5ldu2xinl1fy1P3aBaOMEkwMfRy1L8N++988+FMGg+DaZWHLxy5N2iVG6jy9u1qu+PogW8YF6Fp6OCwhj9cipccgcM176z5KL3ZpQjfHJb5sLFm15jEXE55+4a8ykvhKm8kBg0ockQCFFV/Rl+oVKfeJ10EyydIEcYBnbqP2r4dMtOZwo1MreTnzit75IubDWec56NneifdMs7wT6I68GwLammsb5fbBwGLeNud3fQ8iaAArw450Xwheljww5MRGlC6gh7+lmiieOcRwT4qV59Xi92acekKx+MEPQoNo2XtGbfki5EHkNAtGN5E79QDApIqbhlQTSjX7i4lGrf+u0KcNxfR/5rBDfZT6v412VA4hHSRkda+5BZxOJ27L48YRe5q30eLaIwh08jyMa6QVQfUppRjrg315xMUUuULOuW7CqocuWOCdkke+x8pEaRB4X0CWZOLMRTULucchQDoz8rmqIN4saIaadFo+p2hT2lbIUexw3vUtuA8/25FwOzw3u4Pnxchd+xQQlgJ2pqS2xYoP9WcL2dNiMpxCsoKnUIIYgie38WG0IinD9OWzPptT0kZNDg29uHBPCKLJwuBhh+h7CpunAWSoD9ICtVAP2BnnXqWNAuVfRXPFCbbPih3Fek5z1TvKGjrPLEPzbe/t6B+fuOEqf3PYOLGm+KSol2jHH+n/+PzxAPv/l7Hj0m21leVNbjHGiwS5DNorkxBPws9V0tk8vMNYwUN3k+re/ODoSLAYM6I5uARfxA1GG7HT/vkjeRf95r9bi3JQ23e1Rr7MvhL4baoGMBiiKUS7yIP/2YE2uXNxfEdltHEO5svqUZKN2cafYxsEKTjO6zCuji0E5FDQP0LxsjpJGPQPxJnYiuM4B3LRHzlIKHSavvTAg/L3tgYBTfvYBbOuQnNi8JziNxXxifa7TbiwEaWza5biRXZlVF8lNIEUdSCmu0MbtGmbSn9vv6chWsqoSgFVmEDUmZKyf9/uvyG2XKYm+FU+i0O0xS/rk53cJI2Cy0lXHmm+snFbWlGR6Ymyczkonj2AgVNg7xW7z301YyX7FVW7+ZRhhhDdxmlFgJ3/7+FV800tofGgxCPP9zegsgqQ5Bda/xRaYsksPpKSQy/HLVKn0BHr4dYeefAkA/mELLdsQTQ4ullgo95Jh7rge4NkBWix84SNEjmRQxYSXSBwh92Vt3++5J+uzB5cHr6bFDRaW0h5VGeIdqj5tMdabRN0S7SixWwUqEkEbXO8RWfoEBLzQprW+QBGuXNy51GTftouxjuqrSjqCW7jZ7wk++eKWnI2CpkE/F/06p/egD2j4AqofBB6UrQHxYVpzH7riL8yadRpGl+HiBkio7v0FU1o8klifsm3JhDyPfM4RkxGsSrYZDWqCaZi6Kr7tHRhrucZJ08qeZ9IRMIg5pTp6qexShOU9rdBJO4scm8cH1aLOIaZIxRHFhwrX3d/DKaIQJbqXUqgxH6vUaPW4QALyfSPQpMyAHJ0jD7OAhFldbxWz/Rq7z27PfNkjQsvGXnRh+bBSdAH1o5S1vATK+8RnID8ers8A3LDcQqUH4ILLZND75fRf0OpedZT9llpdGVjA=="
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000325 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```
