# [BBH-2026-0-000976] S0 Critical — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000976` |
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
| **Plaintext Commitment (`SHA-256`)** | `70afd7185791331d75e4f6a5d0d3102e110838aefc140a3928933b7be1216da0` |
| **Plaintext Size** | `2334` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000976",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2334,
  "plaintext_sha256": "70afd7185791331d75e4f6a5d0d3102e110838aefc140a3928933b7be1216da0",
  "salt_hex": "d6f229c51b4376e5546f30f37c422d6631032e280ea38aabe7a1b6a356200a9e",
  "nonce_hex": "b48a794ce52c0806486e0e19",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000976|2027-01-24T00:00:00Z|70afd7185791331d75e4f6a5d0d3102e110838aefc140a3928933b7be1216da0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000976 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
