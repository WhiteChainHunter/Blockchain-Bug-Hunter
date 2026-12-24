# [BBH-2026-2-000995] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000995` |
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
| **Plaintext Commitment (`SHA-256`)** | `2d2ec5df1beafb818db5fb8fc91b8285204c93e71112932be12c6dd9aef540c1` |
| **Plaintext Size** | `1238` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000995",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1238,
  "plaintext_sha256": "2d2ec5df1beafb818db5fb8fc91b8285204c93e71112932be12c6dd9aef540c1",
  "salt_hex": "26804809a1ad88bef3e8ffc3c3a00457dbd5b4ccd93315052cecc5701bfb0529",
  "nonce_hex": "f3143965f79f8ebe50b69947",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000995|2027-01-24T00:00:00Z|2d2ec5df1beafb818db5fb8fc91b8285204c93e71112932be12c6dd9aef540c1",
  "ciphertext_b64": "Z35Z+2YOGP3DUvUEYXi9VYyslWAD+54kPMMWilDGGu4amXLxaG0g/KBedSDFdpc2tA7o4Eo2YNGy9OsJk1Ms8Icxay6U4iKm3Bz0mjL8c/qAw3MZNnrQ2PauA4lv3suO7gu7HmXuFkP69ryotxC3nTOe1LcnTowcUjRvadYvmJTnGcHDhkrOSYGe8Qiep2xMxAiwZ4Hrip1pKH9Vt1G0E6SuwRDIoahjZdJNwrZ3YlwrcMVbLymy8PcLYLmEtGOPb4yqu4AnqsNrUyZ4+Znnd1D9LIwVcxrErW7FzCVdEGvqQLIT6IfN8J87NOjR3Rc+Hm2o1R3cb1mpQfzOVDWm83BnbneXTq3B1FoSdHcFfqsNI8O0kjoaGFc6NWhoNXtyG3mZwa3tuXv5HMo8BYM1+BMO/UzVsCxets59iNhN0WDrm/zMbIKMOa4yF4+X6eiqIQChmkH7ULjO3xy+caV6XFoV+cE7vmH4oYTjUbMJFrzb4XpuQ5MfCC1sqjZqsXKvKjXKr38Bty509ZsjReAAl2cDgiJjHpa6KK8CCc8i8yGex/r4IP5jKtWd2RaMIdkjU4osJcrFcQiTXa4cs0XR6Ri0aObjgnFlU/oFXC0sYExKdLvnP6WpIQ63QtzydPu93Wl9Zn/aIaMQALCejAY4citESg+ySy+ZdDKQHLzVZyViUoRX0VILBsw3PmmfveDbIBOLZhG9/R8NYFNKQQI0Y2a+ntHCBntguk1LRdsYBceItzonKv4qRhZ+i8E0oWeXYrhEV7TjGUB308DYcLh89psAa8QbcHNeok3uQdpQ1Gi9QyLAbuoW07/XaBaWLrqLnH+rii5km+XAGSBoJuU+DpAyFjmg+VMa89MEC9+PEL3EEMXgyQXMYzA5dqfBUN4frZjoDzsCkM3e/RwMKDf15IEKW2o5U2Vn6Whi5I1i5jvvLui80fdY0zX+hASZpDmLxEH1ae3VeBaz4PoQD3hdlokv4FGarEeueWfpoZYA6DvhgrYZ3URxMmd612OW8SGWJllboVOMcVgKI31w0lzuciSBe7rrucEEsdaBBGMZjSSenxHqeHZr9R4XDMfESeOmZ+r0lEYOW2SveRAxy2HAFikdyYtbpCE3Y43N6tN6ntt+5134qc/OAu2m1yoSeK9c2KWFMjSwjEQxlVQKXAEqrXWe4Vrnta6YlzARvvqbT20eNB8ApsnRAufaLUZgBai+You2Cd0CLFfSlpOaQRpDPPO9P/pgJ1vQuvrQ2w56W73NjjcE3NcHDf2F+NhojEPsWd8w/phLA7VK2bD2MEzmRUxBK/uw9lnJLWS2Mgtk5qqi7PAgMZFA0HKU9FsnxQe8X0ClGSNLufNvoMAkzjwcFdR58+LOGi6QfbDUn6TuxJayPQ2VpRllhU7ZZHflcR6kSIe1IHmGvtNyeNooHMl8CjkDF6+dfq5vIz8BOkmTpKZG9DBgWdyzv6kbPLxyT2whnFmZE1AHTsUYIIQMPPzkT9tgJlKr2Zhebi3D9XoYu6P1KqVjXxXhyaLFDKWrgtxgJbvUbHpBJH1hp7UuMWY7Iayhl39KXsklrSWMBiQYoyzhCXzu9iVBGi7XFWZ+Na6rj36ZxtRQBnY8bzQ5U2YfGuMlkaz5YSYM0EOOgBYGJqhje8WUJlbcGisEOyrYK9RaUfSLdqpW"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000995 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
