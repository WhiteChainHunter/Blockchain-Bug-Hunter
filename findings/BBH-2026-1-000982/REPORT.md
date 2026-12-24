# [BBH-2026-1-000982] S1 High — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000982` |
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
| **Plaintext Commitment (`SHA-256`)** | `ec04f152e0217d67651cc1d1a7640a2601109e7a7471448834cf570d7752048b` |
| **Plaintext Size** | `1484` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000982",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1484,
  "plaintext_sha256": "ec04f152e0217d67651cc1d1a7640a2601109e7a7471448834cf570d7752048b",
  "salt_hex": "6673fdee4ce9cec4a706969ffeed2a8bd6aa3009ccddba69fe6131fdb3fb59db",
  "nonce_hex": "c78bef4cb4bff1156b1f0fab",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000982|2027-01-24T00:00:00Z|ec04f152e0217d67651cc1d1a7640a2601109e7a7471448834cf570d7752048b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000982 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
