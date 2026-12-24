# [BBH-2026-1-000987] S1 High — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000987` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `0d3df01fed9bb4d1bb3e7247aff0320ebc8419690f9236ae8a453fcad060f168` |
| **Plaintext Size** | `1411` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000987",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1411,
  "plaintext_sha256": "0d3df01fed9bb4d1bb3e7247aff0320ebc8419690f9236ae8a453fcad060f168",
  "salt_hex": "e51689d6c4906083e150de228701de5d1883203bba0c3b0ee287c03491ff566a",
  "nonce_hex": "03037348c5b72b7d3ecfd655",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000987|2027-01-24T00:00:00Z|0d3df01fed9bb4d1bb3e7247aff0320ebc8419690f9236ae8a453fcad060f168",
  "ciphertext_b64": "g/hcAO7teOlNWOYC2l8w2NBl6yFlZVEXvDHaQ0tfb1hWkjmOGcHdlLlecgXeyDENuh3YOu2OEtGh8ojUyTqZyHjMaoRDFSFdGG7UciQ6etR8SvO14dfbbuRdPpeOuGg0zfuZJfYXlsg7uJlOgPXTemsxWQ04xfdNatcW33E0FjhHfOumMlE+4a3fLQeDeTp8Iw+V0ks1gA5HRxXQYZSk4sqXaL9DaER7zpZO6V/PM6SPSZpLYD/W8JXFLuw8GHYlKPWzPQRkIf7KVRmt2FebXXRsIIdGxnt2WrqbTfObJrLR/tuiW/fvroRQbEAYtqNa3z4LwiQ0w3cg7rP4/rrO8uV7E9rXO/eluAAm/JgWlWbKcyi3fyz2bRnJRFviSoly39WBHo6aNSfCo4V4+oLuT+ZXckxS7W1ij23MIPZoYgH/NmKzRmeJxiYEW0WQ5WKYPoUR0U12KKoxyFBO+7DxtYFk8ZT9P+wouDp8AaENA3H7kiE/AiIZIXNAH3HZt4NYV6IlUhPZVkde9IDLSgsa7pWdOprhG+5NvjPhJCbSV8zFaYtBzjZyDkCv3ODbwiboxamLU7R2hQbdhJFdQdtoAbtFNuY+WWTHmZna/sBMtRTgmmm1Ovh8S4YdLmo/t/GvQShP7bWgg3InyiePzdqVX7JVX/N5vRoWUB3UCwj6U6d36+9wDJcWJxwHMjekGCIQDMNWK9i+gvRLK+Y0MU7BGVOBEL1HXec0gMdTOITAwjRArQXBHn6TsAi5TmJn7CVoMuRaE+6ybzG9sO9VbkGT+ZX0uKmmNor8aftvAE1m9/WLSyqVcmC7AE6Wh7utvVg102qgqrNbzeuXER0mc4z+VOxFUp+l3d8277bL+zxNA3ObnhSf0gPvHktrAGrxxsUJqtENOinIakSM3C1dIAFEcZVzdx14i373KiI3QG9YQ/LvY2RPjgANTBSJ+nQCGGl2cpEsYJJw77m3OHzui3C0v2I1gZCIcz++LVVr0aBVjpJYYg0UY5OesBCXXNJn70waGREqypvpRwA/N3o9hxw2a8MivnX5z5QB81uAIrKvsQhNJLYLDJdyh8U7trA6cKFeQgghM2fDMBJUGKv2xNk1z+3TLEEt0S/dFAS1E+pc7u4UeVNE+zt7fhrswryCVK4vVUQsCkF05T+iohe4wkeDLeZ8veWbY9xgJglW+UB8zhrcuBo2W788dlDakn2s0kPbmKnHNMnFrF2b9XJiRx0TcqRUSNkgfz7fYwfmgDYT+tajOYZ7TlU13ms/sj+rWD9+QiDSousbqULKPaThOkwbi4pBkKSrhmj5L+jmYe2+BcqkqYnwsAZPgMUE4OLgPHWSuu1jUEJj7vTuy9wZhV5XLeZ/xqXfEeBSg6s7qP5PEjGATS1HWik6iVzv9Ga7wcGw6eI1+dLsQnxa/Guc7pAYlZQpl2y1R2ZXMpfx7HsrZm9eP20Wl4exWHuX6SNAhbymz9Q7qdFRDnS4tIX0pk/G0LgW4xkbu6MN1rOJT7AzhiUgz8rhnVzBiqrRT6S74UMZCqB0iPAyXD54gYs687gs2XwvJKKR/eK8xumbB0PS5axrOCSjx4A0FbvoDXeODnxnyUQBIaEuiHstSOq8FDQ1cuNQp7dmh1Y+ss4RYMTUNEzWfqtyiJ5dpGIE6//nf1sC/tpNBtZiygt7xLuopEQFhiWRMEtmTUXvUWRd8s0fP4T6VdU6K+SWS83qXS7RbOpx1Az+eQ91Nq5jc0ZzbUF4PJPLVJ6thjgaOewqA0iZcqNvSKA2nZt96i8RqB/vPcwH8bPTORv3sUV8TncaZZoD5chqkTsMbfm7TaxE2ZO1qTSBmsz7gio70fOOP0BCIhqWIZpX72V9T1vwhil70DAQeMK2xMTj+yK7D88cNQ36y6Ax/1o="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000987 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
