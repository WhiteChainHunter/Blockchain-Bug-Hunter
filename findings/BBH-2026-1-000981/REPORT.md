# [BBH-2026-1-000981] S1 High — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000981` |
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
| **Plaintext Commitment (`SHA-256`)** | `79d66c17c24a03a3c73dd283559bba1f45c5510679c439d4eb1b7302ab3183a3` |
| **Plaintext Size** | `1364` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000981",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1364,
  "plaintext_sha256": "79d66c17c24a03a3c73dd283559bba1f45c5510679c439d4eb1b7302ab3183a3",
  "salt_hex": "fe98f033bf641141468ef3fc1cddaff74ceccf398d897adb2d5f351341ef2112",
  "nonce_hex": "735ec7d3a35aab5581e7f48d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000981|2027-01-24T00:00:00Z|79d66c17c24a03a3c73dd283559bba1f45c5510679c439d4eb1b7302ab3183a3",
  "ciphertext_b64": "aktsiv9e4vkOFYfaGXrtxpsLF1cX3Smeqvra7CX+s/jebTYJkEcwS8tzE2GbKbmA3naCN+jIc8g9rzzxzt0zfNZTKk0FVGkyQ/L/nt3VwTH179Jhn5j6nkNY/ZQYof2rAIZGcc/PTvpYOZo7/yawvpN52E+9GjadIrbOzdYXKPRMAEiF0/cnsWfDoEExcMGoJAKPFlukyYNHS9bIY9bQpo0OTlQnFy2CpVSnMxrRe/+SiYZ/F4PE5X2+ow6JLLZVEFUyZg2uzB3VfTR97VO+xnuEgPUGZ22VBJbyc2ApRQ4hvdYqJXaE/zYolOgxdZ5mfXuxGvch42l63k3BOcnzNKV6ICMDgNmbDoZNvz7k29yl1rKJ5/jy8bnaXoRA1Vd+MqCyaye9oigTuCPfY7WC70JfiKj0nmnXD/tlpfCgFJg/1/0rB+kWjvujfkVBesyQG+X5yQiUcLsr0WE5WUa3lMDBALPH5MlLwL44lmtDmrMqz3oDUE8jnNhkoxcpuq5MKGlQFQPT1qB7U3GOiwxHNlAyobUvh3jbgbNrgC90Bbnmi0zXzw/iiCjcQHhxgkDMqj7pVdYyWfwKrbvamIdOd8oCFC6NtWR0HrQhWxc3YwNxLTjphRC/6KRXWuLH8+Qf6MBycQlG2t0cFNay8CHj4CWHtkYRHtFWc7b6acY3KtyAV67viFQmSEFk9TKczBOtoc/Q5ZEIiRhGg0QDgjnj9MS7zfQAFh1/5+Jirwkk9Cwy2XLM9dR3/pjSeQZHWkqDzfJiPANDPGsTkv0uX4cwbBc7V/LDVb6jAMTUWhmxkg6fcdH7Ep1lPcD9FCPmXeIoxP6SlH4kmyFiRByqlouXqe6GDt7IJFNnU5EwFOuE3BHqg/jwI7oOq0ycs7cWmxTQS4AI+vSYkf9aTPvVT4RfQNR7XD8YtyqwHhaJRlI/ZIjDYAe7FIwhhOgvlY+j9GR+ZZzBwjRGJRL1Wiy0gkMOb9tkNGNCe5AuLiM9NdwfCCrvDcI8XMgtte7WkWFUmK6doBR9Cnecxd7q85wfnVq759iuWxa85vFXZD7Uh3X/2tnUVwc9F1RuZoD3z/XcrHW5v37qP3eC/7msG8dkOrgeQqVnT24KJX5Zzxjd2mfmnSR0YaptMK6eFdfvnIw+TUIhI2v6q3e0/ymM8c7NWdpXhrI1sYeZEuaruMu1jWidPm4y/ieBYYOetqZWGq17Q/rSNmpZRtX7r7qbMwMeOc+fypPPnDRoxPc+rMtknajKN5iVj68bcVeBF3DArit7DVdzsyO+u9EA1NE9HQL7wejyOayq6zHQXCmygFJoz/4qTnXmxOq4f+DBRR3xaKdVtULAotqjTMjL/ef0VfRkxxtXv0cNEdjuWKUzHk2Xj+Aa74aA00UmRUjN+ke0RfeSjCCwscIddSgdahPWLQL75h/UjICop5p1sPtPEmCq5wjsqqPZ0YsmZLtsc7TfVxdRoiaUbGtaeeccCmAu6F7vngsSr0tgEmEmduyZ1KS80IPTXBglXGyfvNJr3wr1Vs9x7kH+aBIZv6/GNH65JoyWsDCpNLmXhSTdIefI36wvog1gLX8wXnkZj107G1T9OF1g1VXqIvqbfGXrI/AioKChyg33+7ev8Lw343ZFIkBJKpEpG3kOlMeWxYgB/lMTsug72rgcCi9BNh4itGsxuMCy1XK35rRx/GWnB/p6jaBZv51Zya+meBesOKJzYnXJqR599SaQVVFVdea+iYH4c43s3NsX83mZNsj6g91T5muCMfM/KplTfLLJ2sjMiJfqKjpdceozkK5jv9LWNwcvbZXSBTmRA70DBKzhvDik8i90IJkol7VfEJGV"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000981 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
