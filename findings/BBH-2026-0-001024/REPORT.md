# [BBH-2026-0-001024] S0 Critical — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001024` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e0025b8e297d77422b9392b44b49147fe1e7f38dcff32aa4b1c5618fe9011cc0` |
| **Plaintext Size** | `1898` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001024",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1898,
  "plaintext_sha256": "e0025b8e297d77422b9392b44b49147fe1e7f38dcff32aa4b1c5618fe9011cc0",
  "salt_hex": "0dbab9552fccdec7b824534374a322708090f7239f521dda71e9b8f32054fa07",
  "nonce_hex": "7d35d96e41a0855cc6df4e12",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001024|2027-01-24T00:00:00Z|e0025b8e297d77422b9392b44b49147fe1e7f38dcff32aa4b1c5618fe9011cc0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001024 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
