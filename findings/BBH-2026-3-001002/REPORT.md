# [BBH-2026-3-001002] S3 Low — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001002` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `0a2deb38939c6d04fc01e461e2ce1bfd27b48543dfe1c75547d6b1fddbbde4fa` |
| **Plaintext Size** | `1151` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001002",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1151,
  "plaintext_sha256": "0a2deb38939c6d04fc01e461e2ce1bfd27b48543dfe1c75547d6b1fddbbde4fa",
  "salt_hex": "8f919832ff7aa63a4ab1e5dbbcb07fd071be3a2ae8e19c7efbeda8a4d6bfd278",
  "nonce_hex": "72a69446bfa537323a9c516f",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001002|2027-01-24T00:00:00Z|0a2deb38939c6d04fc01e461e2ce1bfd27b48543dfe1c75547d6b1fddbbde4fa",
  "ciphertext_b64": "WcVZqRItINdJZnBAL4SpOd3S0PU8XlJS/v86q8EAJz/JOp6i8OvChP5HjYyyxaP+KgP48/TCAYYKqobddLAUbSidNwDn6JmVPIccutb17kmbYP5KHR63f6TSjhO+Lj9T0Y2LKowNlJ7D3HRXKbu4iOxamNH9jrnbOwnFYOUE7gQPzyUoemID0hQRhVzxk0t5UbtLF0GNaBGot97kKIGy/GvhF60TIrShqVinL3V7BRPm+rg5XYWNqSyyy2ixTs/9jdy8q1ekilcQlYR2nhG/lIFlp9Wz5/v7i4p7RE44zJA2zsxgmk5LKzaBf4efgUKeyi0io5w/NDBfOOHg1XlPXlZZGjfTC09YKn/gft9/gOCyJ0HAs3L5nS4yMqLM37gKjdmpiUSmMNpBuLcQ1XsIRkrEncVfBXtaK+IpSDYqUGtoTIaxcV6iSxWGqg06EwGRe0gXdD7bXmH7VSq/PYs3N2eMSCau6k7nUEClFw658BYQmJFqh5z0ogudouAlgnQ5kaeW5y9ANgZ3jSpMiy8lb59rA4rwPBXeUcz76JlYlgA9+XD1ztTuX2pYji9EY33glGK9xviyoX2IMkx4TO1ikzgZAhAM97cri35LNhEg4yVAqG9brralAyHOiJzMjS27wP193VUWapWz5/gknqMOSVnzUxrbjJYBsevBJYoW1DmqsN4lOMYPay5jPOyO0LdYIfw+9+yRtvyNAtg/hWgcwnfCaMiipx+ra0kKXpHr/Kb4lWrSR9cu7G55pNMyAF0V4VBZzNxFXsxnNFUzLaVOTUhSODEUftx0z/kqmyYmWsX1/JPD6TL65PJ4L3UE+fqmv+rClX9sacErvf05o0nquEtbwDtJSOHaqtLP1ppL8cEmQnXY1Y4E7AW/O2GW4k59vO9NTOkm7E/R46iBbYOzOwUbScgcBeFyB4nseb70kEyLTyp0jjfNTLR8KRwCvo6iHVsOatImDyIDnxjcfTv19LNR9kglLTqrPkNE92s5T7CW7qBxB25AF8q/syoa33iRZ8Drr/TOOmJpBMzLmqvzR+BmofhjPXVWBLjxgqrzcWfCKDR+AYKWN/Lu0MTfqrkdQhF83cwycB4PlA4zlhzfJnmUOJU2dS3cdpC1zYNeuiIGLG1DxSFyRsVGjx0K6pNFP9tB+GS2DX2T+SZ5bbzOeeYuiZobeaL0/WqcJqVPApV0w01ty6KV9/o/MstFTwDJ+JaXUAyJvxE+cZWmQc6jOZbTxrhpKHY8Q+JeZ8k7a4b+nCN4llkuWj4GWBcsHLVYvMeeMWxAlGclFbzn4Kurc8/mcLEt8VEKAACBnxUVZrNylkczxa3gYUZC9WaUp5bqpexQGTf0CzP206XwnFh6WLXGRb0lLP2NHdsKxWVJTwMFdyWSf0eVxBdcGPzR6ZPUOop6duce/zH2aw3Akq+dgXn+zLCrh9hYZW0lY9bAiNmEK+thGGPGS75C09+XIqOyY806shIOlojxdz1QDm4AoDow9TahaS4cdFCvk9vyqAspYilPDIkupeGSx5VkbLi9M/30l/pdd3s7WkLWiB+R"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001002 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
