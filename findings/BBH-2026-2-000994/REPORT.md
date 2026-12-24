# [BBH-2026-2-000994] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000994` |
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
| **Plaintext Commitment (`SHA-256`)** | `0225d9ce7f3e41711912ea8a9fe2640e5df6dec06c1d9f5cc17ac5e1b4269879` |
| **Plaintext Size** | `1711` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000994",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1711,
  "plaintext_sha256": "0225d9ce7f3e41711912ea8a9fe2640e5df6dec06c1d9f5cc17ac5e1b4269879",
  "salt_hex": "3902bb5b71285c8f86fe1064bbac4cfa8ff0b72634e05af526dd5529dcaf0ec9",
  "nonce_hex": "60fc7f196d57a9d2819f32b4",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000994|2027-01-24T00:00:00Z|0225d9ce7f3e41711912ea8a9fe2640e5df6dec06c1d9f5cc17ac5e1b4269879",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000994 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
