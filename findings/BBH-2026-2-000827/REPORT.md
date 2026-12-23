# [BBH-2026-2-000827] S2 Medium — Sealed (`BMC-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `bimbochainnetwork-gif/BimboChain-Node-Miner` (`main`, commit `58cdf3eb24`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000827` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [bimbochainnetwork-gif/BimboChain-Node-Miner](https://github.com/bimbochainnetwork-gif/BimboChain-Node-Miner) |
| **Pinned Commit** | `58cdf3eb248ee1351e6c5740ecdb745bbcb94357` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BMC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b878a187df824727c5ed598c14b3d29efd07086eadb3812a97bebd3459ce7cae` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `45ed162385b637221799f28720bf5b3a1e6cd1ecb63b781cb34fbe2dd5d11b95` |
| **Plaintext Size** | `1591` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000827",
  "key_id": "BMC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7291078e251bdacf67e267faac397d925f88b4d22af6e4806aee50de86a77e9b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1591,
  "plaintext_sha256": "45ed162385b637221799f28720bf5b3a1e6cd1ecb63b781cb34fbe2dd5d11b95",
  "salt_hex": "0277b5eb0a61b063c1e0175d9f841405cd440ce24e6793007cedfa2699486329",
  "nonce_hex": "99447fc5b052c885d5280cf5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000827|2027-01-07T00:00:00Z|45ed162385b637221799f28720bf5b3a1e6cd1ecb63b781cb34fbe2dd5d11b95",
  "ciphertext_b64": "2zzegGLd27tvANRW0mtqsJgkZdzIrVA4JmbTfNiOMEAIQxFgEzp7Irce4/Nhy+Xa1me6tQoR87lV6iA3gbItnKkhg9iQHa6s5gkuFHO2s0xgKIw5Nzo6RJk66/TU2htqKGpJA2eibmzXr5mQJb82Km5OHhmlX09XV57F6xmzG+BzZaaiRk99kYJdHuNTpHd9NJfgIbS61WQGx1UUh+wvxmBpbb4PP8lM4VGfhIpoc2rOzzlFKgtt6GQYfGGE1u6Xr45bMwi8YUDB7rJcxqmy/4uVTvj4ghBc2dbAcPNmkFXyygyqwHpUovM3aHPRlkTBcO/Py82DvTVODAhHh/UynRm4QUNXCLoe61T5/D67ZvjNLnNeJi6527kyymnZoLgqiDgD/Xd93wYluJMwvsSRRUqRBl8TbcYG1Kg4YJESYXcc2DHWDhFpalcIh3lB3urmwk59UY6jejRxOZeymBa5E9+dcvpKflEw0M9RELTE9o1SujSyGQrKOsROdYg/ZPRnGbnJq46MSrhqhAUGW0DOwuzJtrlKW6f1yQpp97TcBcGL+L6d3/NN/l70kO5jjTbJ+sttACngYwZGrU4KoaM40InklHCkVaBro9aM1gFox0NlOHTt9UytPGff7tsjc8YaMfosf7yN59OQrDxvrAC7PnmohCNBsLdeoFTSFomNqVWVOMHdL4/ujEa/7XXmwe4zzOMzkTNBlCmN/cyMcJj2PIO0LU+C+GwJW10D8uq321chSl28oNTKKk9RurxBGc+skZIS0i+qGJRUq5BArl0qGdE5aMgonc+EpucbDabL3yWqd3XLdur5gAsvH/NN61cO9kejPDixWXK5uhuf0pdgS6n7NzGByaH/+tji+yNAxJo4z+r6rC0cCPx7JUyYv+Dz1moBe/GD8Cmtuqg9Xe/HeyLA1dnAoVU9TDejyXqdXUnrR5YTBAb9FJU3ui5aFYb0rzxVxU39M6XsGZutHbQObnqy7Y8xnDo4csi5eIWUeq9jRau42UY7GZ/gHZlaOpnhW9GqkwTj17CDM3Ikt3kVgPZ1JvMfgujPcbv5AQ6s2YJeN4M/VdxPMZc4b/w5l5OraCWHJbYwCZ6HK/k7ow1qVCAHuSv056wPfwkZYf0eSwx6Ft44btQWVPMG7CwltYG+OY3dkA81tosTnhITUtNX6V9F6ifL4bQzjzba4aQR96HX7sfveB5KQq2n6naN6Srmv3+Gy5f0HnaDPYc51t3d7GeJvFuHtqUih7zhYpTLidfOouv9XmIb65zE9EcB7pX0UQCKcrJtKhVtbWJLBZZXLtySSr73cD2dVt8UYe3APsSAXZk9gtQICJh5H9BiZAYE+2qKErkB/3dxxsH9JJcfoWiDNIaTTbbRiQYXNonfUPxPwLPWKlHVBvbVoUY7CSIXbwzhGEK6vbr78IyghSnixhwS6akxFy5GVHk2YJFHDToQIsI9VBxBF8jgsEZmG2KladYjaMAp5s1hvbuILjNEo1poruwJRMA1919jxD8JusgvwE2R9F7KpYewGPskKR0bSwaYgH27DhPTClh/XCw+tax5Nu/I16jZ1/f/XbLo6JpO/wObevvY8wSTURTKfXlknGhbIxTfThAwUCOnGRwqmptf7cb/fBKsj9jbLhvylWMEyveylV7ZRxBWgkoXk0baHume47aM6O0Yml38YbNtrnk41f5iw5kpVn7PQUoygWAKx5uLMbYSJsUMw1vX8IIZBZdhfWggrsnH4Enk4fKjve3yImVO8Y9/CJvxUUhHEfsZezj1y7MUOoCXeq4PJgPGA99/xrLP/xW6eofScxtSQN039mX5HjFB85NKEWUOj/LJJPjD4H6QU38U5Bo3lh0ZkECc7dVzHfJ/sILI14ZDMZ2ZmFXlBxXf/ZSEHEPw+pgES+BDjs1c5k2u5RxvJZM3EO8N9TlRRgXN58VA/+nHeITo0yLif9q/zeA26p2VuJXoPuEk5KZayO6SuAPPvd5XZI2pxeQ24Bvh7O+qj4DuDrrYHCRzXuTE0m5Gt2XN0K8dnyG/afWZ3NedGqxv4CWaVj1GsFG1FDZYXQ6eCvUNMx+CfCL9xuyVWQhZkIEPTDdsLF9VmhTLrH8uC5CV62XBpPKqBTE6rllsrEGGY10jiubYvFDMCQo="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000827 --key-hex <256-hex-char-BMC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BMC-2026 --key-hex <256-hex-char-BMC-2026-key> --write
```
