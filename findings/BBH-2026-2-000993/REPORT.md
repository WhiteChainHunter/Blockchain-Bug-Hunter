# [BBH-2026-2-000993] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000993` |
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
| **Plaintext Commitment (`SHA-256`)** | `8acc11af095716fdd3cb3df794f2ba15902612051013a8ae28b74a4b66103c78` |
| **Plaintext Size** | `1166` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000993",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1166,
  "plaintext_sha256": "8acc11af095716fdd3cb3df794f2ba15902612051013a8ae28b74a4b66103c78",
  "salt_hex": "7941a7058628979a69370d937d421b2593bffc0bdfdbcebf4c6a919e3d147357",
  "nonce_hex": "9268bdc2c5686ce5f26f0e7f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000993|2027-01-24T00:00:00Z|8acc11af095716fdd3cb3df794f2ba15902612051013a8ae28b74a4b66103c78",
  "ciphertext_b64": "SGcqQ7If6s7y5QNjOAo7yrQcpKICouvs1lSZ1Yv/tweORa8yqEJUVb11GNyVn9vMWpJJiBhM6vzFbqprQmTKAov2Nwe2sr1HqXZdGT95uTxGtl2q31kc+P1TKkn6JHL49nlkTnamVWzBDazdQZgvBJXT375myMe9Y8uvpTZ02dPj5cC3RL6aa9wUwkmX7Lg2Gwdo9UV4l03s/6nuvRG90r+uxzIvG1mJjfoagkeEqf6OvSs1dF4bH6KHIkApAwk60mXPohqdu7Eqii67O+vFj4Nzn17wU85hUHHdjEpQ2wxbdWuhgPGBBlCcIhudpelFazMARtVTMLJm25xvzU51OGPRrBmwFmWX7w8HmHuEgUo6RvIgw05Mn8i2jSoXxPZQ4+2RcOQyMf5y1kZwAYHImA8TVjZEIbOxayteexS/X5A0ZkZwc30XwjxaKYPdZWgNfMDd2YiiKUvBH0iw2knJjtD9hRv80TG2VnvsHiDlNECxmFtJM+IzCmAEmLS2h81k4LfxOPm7zcOOd+mSrQWT2bdHiEm6XSRjesoPiDl2FZKDwnRZ4Hac4m2EErkY2QGFAwWlcOhnTs2MDnUgHxuGwoVcVxJXBFNhXfXRscLNCE9RtTdvE9D2gls3v5SJp98PfPiugH2uTETNYueoeOSwvbUT/x4wByMlbUQYjLuhdCSkunTSSKxS8dDNcponr7+Ek3eotWbaV+aCCfONQ/cLGk+kqQX6vfloTVMlrsnZadJzCOXPm5q5tM8Hu9WoFsBRoS06TRkcVfocRJa295Ca6rxe6xLq9IqsMZZAJcwd9UfG2BLdCu8a4wAvGqr1DP+iPg+4KrBtshgn2mq8x0If3gDY+EvG3Pys753jGGowJxQqfqSHANQC8Fm9SIvGG2nFnIY2lD4AMa1k266vNuW3m4x4b+7ceFMQ6VZOllLDc0kT1sq50nkMt+0HJt4zk9CHUCgNqHBRb9I7UChBYMX3afSmf6zzZPdgML5UggpameYagY3hp/NiqJlpfKU9KBLR7eYJdBvWoA8Z2wnSRzdTnNQEC3s83yHaXDD7l14wxxp1vZ57uxpGeHqFf13DLp33UwZ+EStL7IJYOUWro3kW/9Gi+UYJvjOgpi9Jx1EolOaYtWs0VmBlKTEh86dTMlME67Rf0SUvaAl7ovvETX3lIhgCDdbrp2tWLQQNPnvcUlAlEADra8JFW5HzBd+y/LJd4wmWGN4pnWZ46osWTgz7jRClkk3NJj28/2H0wDAfnEoPktaAv0cesCrqTETvtbti8OwrW2+egZf2icdjPB8fduALGADBERaK7s9wN2yNRT+GeMku++9p2SkKX06Q/G7nMXpsGqy2n/i8us+DUH8X/XU9YG85ApGfn/5UZCHem9xVGbPcwnw8EagO7z9zzDjx5i78BYaJsUbidgaFsvLPMs/rGUEjcnG/75hEcWn3QUrtuEDCzGbTjwV2KOwD3KvwHJ4qUG2gfmDkmUcGLGJeIYMvuFxlXwTcMXWVLk4x7O5a6wVtq98s9kvfE1ikBrPeUwgv2jLpPEkP79/UTAHd0EuGvGGCX6Zfky4mHDFj"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000993 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
