# [BBH-2026-2-000375] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000375` |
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
| **Plaintext Commitment (`SHA-256`)** | `6213397a8f92f1f2b5108a5c8efc920bfdbb29f3abfa9d6e73789381fb070b84` |
| **Plaintext Size** | `1279` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000375",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1279,
  "plaintext_sha256": "6213397a8f92f1f2b5108a5c8efc920bfdbb29f3abfa9d6e73789381fb070b84",
  "salt_hex": "a90699a24d5825a7b81bfc48de6fa6ed5f7cd454db50b63946056dbd5f96e404",
  "nonce_hex": "80be8d5b1ab84f1a7a0f097c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000375|2027-06-23T00:00:00Z|6213397a8f92f1f2b5108a5c8efc920bfdbb29f3abfa9d6e73789381fb070b84",
  "ciphertext_b64": "ccj+ih4+KEipP2K6UL3SiNiQsR/v1xK4kn4Ow9U7OksBic9X3umF/aKGpOVYoS1RaoH+7rz+XDJfp1uI9yWuK1ksLvLBYwNox3+YfPeCNvk94Zz3dQSy+0AjGyDqVpeF2vrKg6+AQg3DS0R6ZdmF7waDE6c/B8rTBt2MYjPImjLNTiL6FPZHD96d7+2sKZ7uhBJFZfZMHRY/O08fClNHwg4SOmEQ390sCQ9698dGXpShDGtjjWKy6WOG7oo3R4k5mj4PM8Z3nMKOjcjbCY7p1eZcytcithuh5ViL3DHxkBN2rdrVBoUcbYRq3s9FdV7wPDHSEDMwIFEx4jzv//PirtLpLErHiWXRwB050hMgqrunlRY60GBQcFxcvHlBdLQ/gIZaEPNUPKMz6dFY3n10WFDYdxmZFRVH2Cs58JxakWlvZcKEX8cbZWVD875VUrHEJQtjU7w/BgqMlX0mF9PT+7fXADYXu5QH/FWmuHmFMruYgXIpDjXpwF5CYbHStOXID9dc4N69pd/rF3Vb4Ap8jZVJXNpr46dAY6zejVQaB32Mr/qEmomR4MHM1U9oPDBYW4j+WBBUGVXn6Be+Gji3uSePHKNx2l9UjHWRu/V4/2Zd2mSpgl+DaIIvNCY9eKHhl3c44BQJGT3G7wX1UeFPbO64ebohoH1UpP0Jf8J3zbc/B8WOmUDP+bC4VhPnVZtL7tSNaAfkdGY8GJNpCtaujlPN+XD77rVL6l6rG4r+D1SzdHZiE2Z2XmC6EbfQARl1KLLQgiMxAB86i8GPPDDMMjVP9vrikKDDB6Km7LtPdth5IHigB0wl6AkSntM7BdFrwsxfW1wdOwh6505GnUcqWelp0uEESpd8uwdEmJogUlok6ae68gTw12Qw1F6dCTKs4XSUf7LVssA4BRntGwITnhqZ+sssQ4s9hZoPMhbhxVpzLlkVvJCXlxQJKcS1de/m6GNceMIeJ1WcvH3LJqd3Wo05ZXevgeE9rrg7JhaeXtSudXcaT64mBoJUYXeutrQnI+vnRGG8CiNquzui0nkXhZ2D84dQ5AT5WvHaDncc16zo1gDfgeXw2SmXKdDt/HmQZkkndY+mFL4qVn1QanwdTOjGmvmA+fBQcPBXxm+gTDxLj8RrUPiXhzl7qM1DfJ3L+zHOmq2L+DcwtcJWIm8bcnotJU5Wuvb+O2GateKZX3JrDUF/zN9oCUD6u5QLyRfsMU+mPTtgOwQbVKdF8AL3ejTMyKVOo2tPLQIyQXm13T/roeUP8OvF1hIKiVxxhe6V1oOMUpvaSPIoyQQkv4kIQx2A/sPh1pw4Z3oMMD+ozahEZjV4vYk7xSGWpFjKrCQ/Ln1Oo0cNIK3UBIT7kH2A/RJ6j6SVFCRkZZds8MNHhA9ToWXpiZZhNmJ9SmomgUyHEmrxngVfpiatNgSiBHE9FHaHZkK6HRicWz9lMpsoOC/Rf5LItqBulc+YB0jr2FjyMBXXkK0f4GPqDB6OQwE0YLLf/b8vMBBhBPXmt70eKsWsUWHmMiBdsWnFE898XEH9M9zrFLb5HQVZdwdJTP82rF0Vk+oKKVAKH83PMWmi9DihHCJS4xq98Q3FUXNJMrUpJ3RvAYch7qysGP9OZcFVBuR+uzi7Y5y/cM6lN2ap6pITWv+9rhQKT5/t56JZwN3dvRNXHCWOhkVnza1MW40d/KXbdUo2WdSsUVB+IEBaUaJdyA3eGNMHMqilyMX76O8="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000375 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
