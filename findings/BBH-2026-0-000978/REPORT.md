# [BBH-2026-0-000978] S0 Critical — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000978` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `b0d32a6e9fd97dd83f3e3a216099b00bd8ce6d935602b285c92fa5ae3ac7fc85` |
| **Plaintext Size** | `1709` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000978",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1709,
  "plaintext_sha256": "b0d32a6e9fd97dd83f3e3a216099b00bd8ce6d935602b285c92fa5ae3ac7fc85",
  "salt_hex": "5f4e631a694fe046366956ec99feb93ab033255f09101f95d0da927ec82e0660",
  "nonce_hex": "77073bb0f48c00842949c65e",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000978|2027-01-24T00:00:00Z|b0d32a6e9fd97dd83f3e3a216099b00bd8ce6d935602b285c92fa5ae3ac7fc85",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000978 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
