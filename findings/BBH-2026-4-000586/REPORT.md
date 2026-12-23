# [BBH-2026-4-000586] S4 Info — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000586` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `8d213e88d9e099554cee33afcc5171ffd1f77b40eb225b630d873ce083d8da49` |
| **Plaintext Size** | `1126` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000586",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1126,
  "plaintext_sha256": "8d213e88d9e099554cee33afcc5171ffd1f77b40eb225b630d873ce083d8da49",
  "salt_hex": "fcc07b82f50a35a88dbb9174e008cf6edd62a5820835516f53b66a32e78cd4df",
  "nonce_hex": "ed80a179dcdc759bf8b90ed8",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000586|2027-06-23T00:00:00Z|8d213e88d9e099554cee33afcc5171ffd1f77b40eb225b630d873ce083d8da49",
  "ciphertext_b64": "Fqr43w+PC+ggtKsulf9HYsdwV7qg8/3UX8KygtHToW9mUe+hp+OgAKxUvjwsaDXDybfi3v3yVAwg3nyxckLzxNXZgdhRlfbmkM4wMVID8g/IU8VcvB2VEKmSKzQWdMGW1Z2GkLSTN8kzgQhm6XEyGdJOx1Y5XdsNvsqxjOBNdDUo7O1mqUM3L08Q7440Vpt+Yc6BV0kNrFaotLCekcHjn3mwtqUsJ17yLsI3RkKIegc/TtibyWKLFp9rdMx0qa+zUkDHSQ9Sn7sySBqm6Pua6WhmLFpN2NuZFwlIyIJTz8/IPRJyGCNjuYdcSNzvoQrO97hhGwAnZ64fD2K6w1YvpCHAnJiz+YIDMC9Ktesd3SRI6srlE8U+u9+rgR1V4ZK39h0PuQJv4oNV4OopMhhr6UrgoMm+xTyJiLIXEvMekt5/fLqEAgv7JNYQjqNbeyIPlH36nfyy5j5YUjGP3iy1Ny34HFa+td00qtt1rcNMPL/+CfBOCNwDLM62EpOHpwCqu6v8lS7EUi3K5wNEKOa5mmN2Ohk0+0fTbbGySJmWUZAetzGTakrecEYKM47ymUKbmZogd4rE58LkXTha4nu+TLDevCP+l6tTcw0Kg3CwW9mPy/IXFx8dsmSLMmJohXIPFx+AIdbVZns2JXOZEzTUIeiK0PHm8ldaprb8itsgr4+Q5lJl2tRoFItXuuKF1id28vybVwv8g/6qjoUqTt4W9virV2wCZXnUjOH0o9gf6L717hWJ2djuQV25CeMS5OEem5ILYLOTewmHT1po0mZlsE7R6f5lprUqLg7X2lZAj6T8eZLIQg9gL+BaelOMqwyKIW06g0T4HOQY1aWSb0FcNV8FLFe2KYiCtag0JFL6BL7xzSgBqa83TV5NjGc9hy9sWRWJj2J/Fs7aZwVKNXm8JvfpyZ6Lu3S3cPwabOcAkJ87GzKhc63n364E5t7WdQ2I6iYhsl7V9Crf0KE+SffbTMdmemZ1YvXhZ9ubn9/TGM/DWbf86t6lcTIgjVzR+GuKZeXUiQ6dLmt+56wNh5jEMxiAiA9Rqr1wyVtN8QfGod+tYDPvBUDOIopTQBebEDXtORP5qXgd6RYTNPGrlPMqQGlXNwPgZE/51PetxLdtcxYb+7Xo2N7soWx4+q81KtO5TISaaqovr4nganNF1TqzjWisHiwp0cQUpxX8TqKrvbwVdsqZAo+nlO5vdvwrjAXJOZOJS8/xn5k2liOysbY92dpWrr0gG0DdRDtnCTik1BqmyJYrl5EaRmjVsj8aIVjD8z4meDwPS4v+cA9bkiv93bj7oKYXAwhACA/bP4oCWwDy2iP5kb+S6WYor/I0vWz/+v+u9kzX8KicRxjizzvOYTBK6AcgSkOVfdCL1EtP93FDvuyAH+yYZHwGbEJfm9Zp2ZfegYOy0Lg4tv6hFowRR18j10B+469NT+4Vsq0qmLF/aws/tfV6JJDjSg+KRvHJPaTBdjLrJKeiOhaFu11UFmRFI93JaQo7Ryr+MK9vGlcthtIcR6k="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000586 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
