# [BBH-2026-2-000465] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000465` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Conflux-Chain/conflux-rust](https://github.com/Conflux-Chain/conflux-rust) |
| **Pinned Commit** | `642b974a6dd7f679c660d0e6387be601f280a473` (`v3.2.0+`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3r75-g96q-v48f](https://github.com/Conflux-Chain/conflux-rust/security/advisories/GHSA-3r75-g96q-v48f)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CFX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `491aa3df560d54e63ea81b601ccab5b8715bc19bda2bb5ecf322778039e98d3f` |
| **Plaintext Size** | `3466` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000465",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3466,
  "plaintext_sha256": "491aa3df560d54e63ea81b601ccab5b8715bc19bda2bb5ecf322778039e98d3f",
  "salt_hex": "5041f48cf975f438984c65b9ef45705970a3f43b41cd7cde9a8907a711caeff1",
  "nonce_hex": "fb350fad503f22dea39472d4",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000465|2027-06-23T00:00:00Z|491aa3df560d54e63ea81b601ccab5b8715bc19bda2bb5ecf322778039e98d3f",
  "ciphertext_b64": "9YsI1d1PFXiYmPGuJE/2zDyLjaD9AmHjVhEpgKtU00m+Pf1na3VYwPNXZMY+Tnu6QOhDUgBP3yfQEYLccFo5DY2Y8VOBJUm5bE/ckB5CBCc47v23Csp2sSEBqhIXvmg/ytg1Lfvqq8v38yiJvSP12gQvYKg4cR5Wfh1jpnwwDzSutLEsFhM7fBrjj8nesaKeUGrYXiIHpKvvVl9x3IIGYrPLKdFF/aoR2PqIIK7DcYhSAt7E9o6/JrR0af0JvU0iS155j1NsPq/wenD2p0KWtwTjz+m/lfrkoXZUVkSpucK5H33r7TGvKXzjh1nmVNjPYMy7SjzkF1+itpIOVuZIv/Iu4aXfhMb8Udcr/0OJNQm+2zGku2bjRRP+rgP3WOj/zYURsYensJUwZqk+1NHGL3/nogJVseosnT6/+lHifLKl0LQjhmhqMfRaBp65HdTBMfKi3G2yqcXxk04iLbqmsi5lhCtma/MlDa07JCwtfkxpa6VDkXboNzGOW5V6J0lfH9cT4FpKFQWdYMsAdXVnliGbHkSJKdClagrAwNE1C7TNu+W3ZdBiYlMo2qFy8YRrk/73awW6znAvIHyzBFpW3/wPbwCJ3HxFjw+z7xu34BkDTqRoXgy0S6N/kEiVNqC81gTxE2eRRenpOSiPtb55HS2+iMDoKiGREpQKYOBpV7OLj6H/mfSj3yhOTLwowN0FAV4qPTQrWcmt8q5b+0DIm5/P2bbShnyHaWwCrvkf1Esm8GXdUQkhOdCwWhwBVqW2bFV+mysIty0eIqsB7VErfxKSNI2zFNe+B9sxMrDf3PuSBH31+ubdKsiRpRAoqOcX3AJyS8V8XbExSaCeNE6gEcB5lJw4ML25NkSdn/GnuUtZywgAKzrooPbEmB41YpDNwdaZnRsaOHtQzo+eY0jlmQ1t2LXZyiuX6Nw70Bf4oSbga+iFFC7mq4RZn+a/r6ylibOINYyKRBrzTeB/vK+AhpdNZc0qcmKenFnRHAikoQ9LMoD0Y1dhCHlbj1XFmiqCFmIgNpGv5OCFYoVQXShr06fZi4AD6/nt0OXjF9yKFgeJOLRR3GKhz/Hy532yJvUK+EcvSvGcmpz9oC/kungSnRdEgjykmNUPQl6O/27v60GlvOjRdmSgTgij9YFfJjz2ek2KXs27BzWnQr16F8p6Q3sIza2AvIy6YryBuIqFMWfg3fTT+uWVssXgGXBHwE0VDAzP2KPRmvrfsXtuwGofqFtJEqIfotjdqzCloZ7UoC51XYqVd9lmSNpzU8n2rEJckZBPeIrXtpPxyOgEbduI4nO3wiIp//B01H4y/LTll5rZLyUVnlbjQuU9YfcXAkaeWQioC1DibGARCxKTpTG0lcg2S57IHJuHqdeuWrYXXm0Ny3UY7ARkGbUdE5kcyKgbD8QccpLBQEtncWJHT4/vGHqVDCBC7H7xfujPVAhuplNkr9QST7BMaJmU+TcslzU+mX3uL5DtTclCnwIhYBa3K3beumS4rzUBKwByZ/1Jmkdv9f6V9BpXGL2czFduQMMqet8HO1hzyEdi9n3qBii3FmPTtDIvVItDrCnXxSEWy2qC3xIL9vw1FLOqQ3kXDRx5QmWu9TjPT+LGlArvqgzhWIiAxY40G74XR0srQfmm9tSM/o3Xz3jhFDleK+Z3HUqnJN/nIIy/wON0OlJ6KwcWLPTWHbCJdL8LlKefhR7gizxpklRWJuNQR4x81CzEpfODthi67YbYdsHSKTtaiAJMejyKItXJSYj6gCPJn+I/nIvY+PQ1q6xDuJpD/HBc0nBQf4vDBREbzi4I3TsXAiaFrEIdtsE61Azm4FZSl4vD7gBnuoMG1OOOmRILrt1KFXTTMpTJEH0BI6g1v5wLMuYv51EQC3ldIi7uIMG6o/R6iP0Y7xiBj9GYcqBhWxxk21nwTlyapCeNnnKjaLp0Fc4r6gCmuGLTf+dbjUZG1l261SuuDMoatR8d/YvRGijVstEYr8VTdOI6kbWBRUSdxJCyFamIS7QiPJ0vUgLh9e73qVciIxRo5VRvzuwLEh1GhBe/hTGHrzEPnqrNJ45bQY4pED8ZKXM2ZjfWyoAzOqdcX6Ise4Nm4H0eKt6jW9bHa+H4Erhra8Nw6D3/VzCmpJd1HLcRElWF8SJ2A/qMa6K9o6N4FynXYywsMCsGII/oBl0Ov5SS6HPA3MEg3tqITrc+EzQZNv61IoayU+hqZkm66NZupZ3NWnGztWNpcqe6m04CfclQLEPIe5qqxd7LUn4eTuxH5hvfnAfzuWTluzGRly48EBaAvO30G3Skh8F2jeBJsnUATAgeifIIZHrAjhL/S7NZU+hHcqH7SqVNq3Mi+suZ34XebiN4V1oaYsiWuEQHnMkYDXIzGUpqpnjB7RBPKJtX7QH8Ah1DCXqd8mm7DVMmybLC3TEEOUh6Bk6c6OENXOv2wmkQzr7iL+4ztye/y0NE83Gp9v2orJdcfnVdv0BqNYu7BjJjE+UOy5KRyKF/k9TWlxEONsYOxBlRSbJcx7z5xDOfjAzmod55vrByVSjFUbx20dOZ7lxZhilUIwc2wu4Hv8mEKTuEO5wk+1E4DnIwKgKQH9yVpNkhECZlgCU2KP10XIfM56r/34Y29gJD/7i5PsRaXhg3VWoXKaU3/ADpNWOBWce0FoN9cg/VV6jxGv2c7fWS5pGxxs7fr5iJOxRIEM829mABNdLEm9K+h6TtTrbA6b4S+Iy6pbFPpOPuX2zfyqNebhpHfo1DChXZXzVK5//onIoqmNDN5Mh3q6mt58qA9riHCuETGPeult71jJx4NlTXAaIBG5M7dzKIi15tVua9D+RjM8l2pNo6PN9d1lfRYQ+uY7J+JWCsZWCXQGbb0dIuJbZunvKQzfn9f9DenkE48BjysalEVFAUG94izQHS+EIAuE03ZfddSpw97zqYNKOYRDdWtwYl7gei+FDO9FceBN1G/1dsJNNGYnDPjjCmKRJhDNv6tEfwb2GVRMbu9wO3w3T3a38pD1MvjjpIUNCRq9d3VYvZtzJMHEUu6vUqfA8vhy2/DPtqJtsI1BbpjJvw+CJ4Wig+dTF26uJ6iuopnK/+PsF31V9uk7mXe+8wVnv0vDatII0Ks0482iC2o//1n7Zg9fds3B+JP2H3B44y8BjLyCZDqohnV0k/cYhGzWPSh0LOGNCeEn2wf0xfpy98a2kyLgM9HQ7ZNqBqKuIRAeMlwu3+JG83u16PmknJNnYfUqTJlMHi9t7WDYiZ1za8/YTzDdZAe0kgYaF6F8amwIO8NwAiiPyMBVdDqjc75A4mTdkzjz/AOcHIU/d3Gi6GbZ4aHlRTjmBp126IxGCmDyZRHcRfXszWalsODkxYDBT0RwxbjCtxs2R9K6n4DY5EsCd1uoBXi6QOcnAv1Kyss9Y5GaFShneP4qRL4Kk5GMOcBQGNsfRMqjf/88xKmK9GN/4gMuess3ZLZIp6thoCrODa/SPJetHmT42jZMlCWyDHWtfdI0/ZS5HAW5+2rggCQB7GD7cyYeXHtL8K0MNaxvm79gMO2ldYY/PnKQAcrrc9CUs/CLEU5beETPZI7sHaPifUeBvsLSY+5ci/Vjtf19yC+r4cZ/M9cU+YQNGVTHGJxQqq1ms26VRnqwVu2+Qvbm53DyH7sJXRBK8KHaw5nLf9CRHBKVdqSVmFFJQNQoGJOkWjJmzfXZbS2peoSBnD64M94o/Gq3Wxy7d9oWoDPfRENVQ4iIVZGD6SqcOkCmmgOWOP37q6f5Dca14LB6wMVCPcgEFb4EsoOsbPFD+UygTAIxPvvtX2LwyDBqVj1sYSSCCjfgpvCj8S0QzlLec6CJBgcIy5lA4EvjkZgm+SIhB1OyYZ6TNPnpmBuYbsbo3vjiPDoRHhSQILy1KlJMP2ujYVJjk0H01mckZG5NbCwwdU4AGMsEYex6QBLfy7icKzI/BSw0G3Pbqq1PoqV7saj5+CVd5wGYXIkySmt/Msl0yc3uWQ0IIeECwFwzooxBfKZMaU8MQc+NnA0rbuejfIsgFEP+GkgURO9OnylWgQ0G9QmuxhFTPbZvxLNEr11g2OLW5vXpz+lHyFTchYXOchhQteQbY4MH4TSU+fWArLjsIrv383oIhbabzASWW5fuc8mOuSSdqyxqLP8gBGiEeU67bMGT0t9Zz8p5JHpBhFgtuKelvKWgq0WpSaZpmZvanjScx7wuawqa6/bGW/JzThhSrPHwvUr2nkaFpXKejvwp04fvqqSDZv4cEIn2V4CPjcTPDz4TydgxklqYkh15KAMw46tZHzlColin/f825ZXJXnV1KQgGRbfVOYtHA/p1l502ft2izcPNBcH3SXg26iUqndh6ACqnGLS1qr+hIDKsH9itsloUXwMYiDOIBnxtEwTw2RoZeM7MCMRz3CgxPYkztr3p8bpDyDPHZEAR9GxNoKeB/SY5uTj21MXQ4k1Qp4526hu4dEHTNnLieRBaOg8oGvuhI2uJoIuJmwrknbLamI2054WfHJFeSAyTWQYGwpi4HsCn/wqKOcW/BRu+DG/5F1REUcwEuiwiJ5xE/asNT5IcTdgkJ08jnetuUV3/ymJb4zN1jfayE8D37xIn8ZrbS1QbgbMWm8t3xbXvH/oELciMT39xkVHrGEJ90ZmIKEFlg="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000465 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
