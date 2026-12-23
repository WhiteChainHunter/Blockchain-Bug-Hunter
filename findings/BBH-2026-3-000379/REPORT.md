# [BBH-2026-3-000379] S3 Low — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000379` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `2a3e2be3e6f2570a68cd23525f110a69414502a7244a643f9859b7f572301cfa` |
| **Plaintext Size** | `1249` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000379",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1249,
  "plaintext_sha256": "2a3e2be3e6f2570a68cd23525f110a69414502a7244a643f9859b7f572301cfa",
  "salt_hex": "2db25c10fc951eeeeca557e7b2acb4dc07fc74d2b8b8803343fd27fa9e410e1f",
  "nonce_hex": "7bc5776210f7973abe08c724",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000379|2027-06-23T00:00:00Z|2a3e2be3e6f2570a68cd23525f110a69414502a7244a643f9859b7f572301cfa",
  "ciphertext_b64": "IaMBAnY/kfF5z1TYi0UpygxfNDnoHq8lrub0qEmnbrevqyvSetTx1twXJQaibhnJzcpwwwqmI+VFMOsytRopqFbqU24XY3SnhUKCZU4vmvk39KPhSbjILh9x05V3K1/aESOCM4jxr9QLcFlvPZHH6b1RpDZdIVKidAbXObiEcShNoNXBuW14xpmVwrFnd5dYeV6tRMEyaJ1geyEjnKUGn/cj8f0ITRKvToZ4Ibg9x0gOqHIImyk75cnLgry8k6oy3LCNh42Uk4NTcubN8VK2YBSSzw1kujaDQ8g+bn1CzmT0j8YKeh7L+KErn55pq4XFf7Nny/0C0CLdzH+lCqtrM6N7PhTrnWflgX87drLFXQhegCuzH+O9uSMx+S4jzsq5bjKrY07WlrS7AmVZoB73H1P2GyagfrCj+Klhu+66WWG/i7CfUyHxswqvVV9xj+i8XesUZJsYzIgqr5Sg/rqt84ZGOdaYE4LMFpcj0R/18z6iZcIdRw4gOy9yHaHuyJJiEcDok4i0cykC1XtSRCaDuUWTJMqsise6Ub+UH/awqR0GaZ09MGTt7NKrNbYeBtRCJ83k+XP4pdRJYhHXArn9cL9xZNy9Ad0EVdarpTta82/LdoRHA0yHsXimpdpCmTL9V/OkXtl3u783q5KB59k99a/ZZU1RqrBdMqjrLY6MGebtnRjoN434QLiRdGfYjcmxn8BkFHHDsa0tgBTYtNG5Q7ySn81jhQw+daqqW/NC7VeHVBcmUghRhJ105g0eiybGo/jBu0lzs07rOls1JlWgpGuOP7i1SAp5iVSJb5O0J5qEZARAx8iJXUWKPdC4k8A5lyR1XDqU8oAkqfImyajy7zzh91UwHMBPP+n15pSPxtiMK1KalX2AWNNqX8qnp8YOvA67THevcno3o+xR1QnagFY+Y9I/Em/KFGyaZi1ePkIdxzh/XgjkbtXk00QYR2+2X1qZNNgjwEHoHUGvzMg64H9v/+88l0o8w1IlBJ1Rks88PdX80fy/T+KBFSxFvDNwwXp+K5zLP518qUOXVpgvxsBf+yMRAoEZIFw5RYju5xXp2vnQiE1N5oJpEqUdow0r5FO6DDlahvzidM6CBeThT7QQrrU+3cnUx25VtG2NEFHFtHFTaDpz0c30SE7yHc9Gp+EatlNEgrdtR0eqs9UfvdFQE5173a8mD8hveCkDcWnoLZl/f+yinKSiabwHUnuO+bMzd52voySkL0mHUiWhBW72Jk0WseiNN0AQ7ZXf5EocFsCDpKeQgqrBAzC2qzzaLIJEx8bnr2MIt2AM5Qa7MNXyIowae8T9xXj5OJuR9uxDvqJlnAhdewivgQ6iHMFH7kHgnmPuPpdVZdp7PMm6HJEqUu8mheHKcI6HA3kznBJ87SVrANpJotZX7GKkB9GMWdw1onKQU27KVh0lJztVKfKxQAlvtsY8MU1gPckT7OsvdnwduaJ/5lXTvN25ZCULG1VuC4q4SKgKmcXaJX78T6EET4Z3M21ULs9nyS44mCu0U9BQrrMBo+NhYgykAeX56R5BHqtz3QVzk6/Ab6JAy0SURnEQ0HQNdO8Bk5n31p5s5DvX7CwXGwYictT/mqG9U6QNiETyhrI3ereCoIU5+XP1HfjTTJ/ccucBZaMqZ+ZbAP/IKyTjqdqi/JDVkYWKJbO7gel1CyWl4nfnYcRmi+g="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000379 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
