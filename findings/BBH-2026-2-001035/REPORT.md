# [BBH-2026-2-001035] S2 Medium — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001035` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `c2dec48937949a8bfa1ff57110373fd7a76ed498a0305e19448537da13406e6b` |
| **Plaintext Size** | `1525` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001035",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1525,
  "plaintext_sha256": "c2dec48937949a8bfa1ff57110373fd7a76ed498a0305e19448537da13406e6b",
  "salt_hex": "13f946068253afdd1fabf4072962908734a6f202f0f2feec758430ebee28d7f8",
  "nonce_hex": "0972ac00fe6549df6b9a4731",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001035|2027-01-24T00:00:00Z|c2dec48937949a8bfa1ff57110373fd7a76ed498a0305e19448537da13406e6b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001035 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
