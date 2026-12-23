# [BBH-2026-4-000671] S4 Info — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000671` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c98f6915466aa7d988cf2da3c944ba22a5cc737d2ccb33874a7f4263f6aa3965` |
| **Plaintext Size** | `1098` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000671",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1098,
  "plaintext_sha256": "c98f6915466aa7d988cf2da3c944ba22a5cc737d2ccb33874a7f4263f6aa3965",
  "salt_hex": "9392d5cdd545e903b587ac068234b8a15a4c033cbc8a13bf8a52f89bf71162f1",
  "nonce_hex": "5a0d2a84d439e54965c0c424",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000671|2027-06-23T00:00:00Z|c98f6915466aa7d988cf2da3c944ba22a5cc737d2ccb33874a7f4263f6aa3965",
  "ciphertext_b64": "9n1R1iSGI0wJ7Qfu2THFQQckzi3xg4F83ZKJbRf70TU80wIdSf/2vsVAk9IifWHOfSilYus4d5NpveBwnP1T6SRZs2Z/bPTBg2lMON+lDI4Wugic87jSb+irVcgaGREajCQoWbaNEvOf82dE6b0KUIuqs0Lb4k33XBziQIOlHH+jpbrzjAZEtPOpmAvxIUMHBeakdmV68QPqIU33jIsZ0mJMvzrg+F3eQDIj281WCb2soUUVZf1bWNPHyjzDKzoYfw7BC+fPBZ560EMeT232/YVyvVodQD+30tkrNNos3sXgEOh57Rn2qwr+wBLlLdHUsb497swiTjyXG4lKRn6SmnNrBdL87bOC0lza1nLWNq/AX65h4AhsC0oK5vlLBFLJYLoJfuLAGaMF2vJXc1uPCB5XnwqO/pFlUNbN6saz/C9Rhx6HlsBkU0YjHQSTFPSuEcSsWjR4zOQas9GWw1W/d8DgS98DRAobUxXzX9tGbZQfmQoz70h0LjydXJrtRuVi/NqX5kJzNJEKqb6VXExmW0AUe1i9K20pVkj/RKYWsu0BWqYxuu0Ee7jUetJ5hn7Z8tRwJ0KXzr8NFCo9on3cHD10t1oFMqPyhWEdDtKSf9H1QAVYZGkz7HOHQIgGSQqFxfqzDeBo9OAj0ioWvvO1T/Bkb1wSTVWnf0XS6imgru/ESMYEFaD8jnRlno5B/R346++99mIzmaMU4AcdKskEGi+rT8lfMMTtp+umZMXZ2pbIK//rGyHXbuXHtOEKc7ylQafx/1ZJh+W2txK8rMgMWD7aNs44ZK6S1GTcA9wEnWYJYJfhQ2uiw8XeSndWLucQElkwRE6ci5/Qw20K5tv3jjH1NUOwjifGtqPJgJeDBCU9NDzkKMDEytwbDiOz5NV8amsw0QsaJguLyVX3cUZZCMpBHfO4wXN4QjZVjIbrqRtd4wvJTL4kmiI00d/pNsZOcfE1mVAaxU+6kb6ineuvHKYM51eKlkQYsPqf1P/eiYyDgadL3/CQwSHOJWR4IPbhIB8t4YEOjJO2LVyA5XOQYY8Zk0VV5r7f/TPjOC3pH9fsLvD0a66kZTrnG+C7lNwWu1DV9ZgxMqijRm2I2+aQqsPtn8UEXzvnzy6uak1c0T3jpIVmneLqMLbl/HcksnooJSgE0CPUgC5PzpRziJdeav77r2R9ZmP6fbKq9pHpe2DvF6rBXgT/vc1Uxf1hwr3Wpm6bRnteQLapBEGGNeYDE0JVJvufPfQAGFaKMKWtoH8HRakZ70dhF7pO725DYmvGqL9S+jc3e6kFbjU/pRuHEelV4jWI/sQpNlSJ0jLrvVN6b+udfOGaBaABJ5CNx8ctQRVU4mfVbGNgLn62aTApfGYx8c7nn3mVQXQjNo1pymM5CliVbHOonSYqka24hUAJ7jAz76oEGYl0UuUFJ5f0rj0gKgPzo3JVg8gkpk18e7JoXN5fiBkq/B1NpfAxFlngwJC+ZDBcA4ZtDg=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000671 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
