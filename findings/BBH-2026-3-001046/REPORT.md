# [BBH-2026-3-001046] S3 Low — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001046` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `ea479fc5b01176ae444269b642a5ab78327366d62f4e533212a4085af791b701` |
| **Plaintext Size** | `1625` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001046",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1625,
  "plaintext_sha256": "ea479fc5b01176ae444269b642a5ab78327366d62f4e533212a4085af791b701",
  "salt_hex": "89b0ef4ba3ddafd38501b77199629f25af2d624e85fb8ce271ffab5b1bb0faf1",
  "nonce_hex": "c6437c05e4fc4205f3920de3",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001046|2027-01-24T00:00:00Z|ea479fc5b01176ae444269b642a5ab78327366d62f4e533212a4085af791b701",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001046 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
