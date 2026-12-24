# [BBH-2026-0-000977] S0 Critical — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000977` |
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
| **Plaintext Commitment (`SHA-256`)** | `bbe008994fc66b6955ab0397f4da8b52e940e647ab52e84b95867b7c749c069f` |
| **Plaintext Size** | `1801` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000977",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1801,
  "plaintext_sha256": "bbe008994fc66b6955ab0397f4da8b52e940e647ab52e84b95867b7c749c069f",
  "salt_hex": "bc4ea3955e4552c8c7897145d3fa65ed11e8e5687bc7b21953acebfb3f42f7be",
  "nonce_hex": "12e58b79c366df283cf013e6",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000977|2027-01-24T00:00:00Z|bbe008994fc66b6955ab0397f4da8b52e940e647ab52e84b95867b7c749c069f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000977 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
