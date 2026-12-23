# [BBH-2026-2-000376] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000376` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2cf11e2c209b9a00bb2fe31add89646c8739d80516c8b3159168cf8ae17fdb06` |
| **Plaintext Size** | `1234` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000376",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1234,
  "plaintext_sha256": "2cf11e2c209b9a00bb2fe31add89646c8739d80516c8b3159168cf8ae17fdb06",
  "salt_hex": "5aefb440071ef70e0ca8770c7bb45c504bee0e4b262d15e445fe110aed893cf1",
  "nonce_hex": "a1baeea0c08819a6455fbd3b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000376|2027-06-23T00:00:00Z|2cf11e2c209b9a00bb2fe31add89646c8739d80516c8b3159168cf8ae17fdb06",
  "ciphertext_b64": "rwAmJPeXizvPUwt7yJAC8/a74zbGma/5vIzQF967ThaZHD+/i0E+2b2FbgBUTx4rYqRtlMaCyJDxk2nTTVwZvSsX87jI/7Yhi7/DAHJge74c4OKAWTfMm2ySLxv7muJOHF5Jk295xV0c5RY6XvHN7lDX1Pi1voh1BAJ/WvLtFiqKAH/KZFJHVCAS5STOzKULsUatYKQyOwaD2bQZCzNYkyD7SIvjtv65oPA1kKwwi5Nqlhew4V7cMi8WLDrlYV+zOKDO7JTyGHxkYyYoKzUgG5BJ0nPI21f3ac8DLJQW56kJ2GdUuLFrTPsdfGjJMYfLq5fkXnQHhkGH4M4iUXJA5LIiCpBfA5avbjUoYeT13Jryzy/ONhE7JYu2PyFxfISHmyFNhW2zua6IA/W2BDdrsZ8J9ngu5s/crgfuRLGUgmh0HFcPjgDcG2olxHrG6atuL1vBf36PWgfOH9XvKNmRUdNKoISNKTYjKeMfRZoGbE1FeyyqYZoOa08EvUcI0o7rPX9EWsE/ChCjrguXL8jyQ7CCh3KXOuUtiKnPWlC849Jv8MqGICw5Lln3FHFrh9vGv8XSZCTdategCwxP9pqcNX2txqNoH7XJe7NgPFIiAvPJfXGrOIgt39P8CSMZ8BlYjUBaThkRw4Jbm28n4p59BY53nAtaqPydMfJ8wAEDkJTov6qtUmvWWQHfjhzRpNMPxtUxT7BzrF0EJwYVDLnnpr7lGi4dkdtMzu36x7Y+6yqIbe6CaLqXLVdkiTLNuv/nM5qZabd+6Yge7nj4uw1sZBzWUCMXcuVPhfXkivg1mrh6XBeTe0SCAhr05OkH8OY+F/z3Bb7LjbBJ58NWmRw5IE4c8i/UoXCCn4Y4vTdZjnsyoGRdaGyDCmzuJ8dhvH71UVeWHqedrbWT6A24NuqnfS4Dk+VSMUji2Ko6DWA1PJT32suTsW/5XOfFjADFXqKX06TiQ+q5EDHk0U15udZ+aEE4HKW4jYDWcFbgBgZcmGcKz8ZNs9QGME6uPnuSanmB/p5s9xVYALrSLDcy6T5AyO/EDd9F1f1UYO3Y4ukgW/UmV+xOMvRjVtWGhH4GTJuIomfQxf1dUgfwnpK7NBSO//AWMtdL4AUZ0qrXxGPJJSvWAHJkp1OIszMkBS2L5HI2yUzfcPQMB58y3nsfe5Evga8brOLDAcXjwDrk4Xmv7nDAuPKAJFNBJAWegc9a4akg5S4VpESxFC6+9WAYUHpOmlpJv//US5O624QFZdCWwgCbI5lv1gW7gNRl5XWTjZRAOUzTt4hyRX1v/KjjiTiqVeKfA7k/bi9Ed44uxhg0VIz2N3ffkKKIi51x5gTM92b4sr9JVI80ehwyyg/HGRT+rIg016Pqv0lHwznG2GvsFKUe/f4LywUxVu3UBv4OQ5f29oBmiurUCMaMyKjfCHPnEMLJCcEjQ1XslyAThVz5lg9cM1gGUaxM6ICu2Gg5v/aRznyyuC5aaimyFsrp9OPc2zQTn8l/c/dfu67v5Bw44M2sX89sLDO0sSIWzj39Z8O4IyuOXZlQ7fxN/OyzpvRNgrRvHr3GkOIHPo9CpOQySMBxkscaOkOTcqUgPE1SyUsZtau69k0JrMZD5rgCgwU7TaerClKSr27dF0vrEOt46kFh5ApFcvyrFE+JX27+hmROa64="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000376 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
