# [BBH-2026-0-001023] S0 Critical — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001023` |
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
| **Plaintext Commitment (`SHA-256`)** | `2892615036ab8c5c4759842b6d574956cec9bc39b1c14519e0ceb8d3d00f0bb4` |
| **Plaintext Size** | `2183` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001023",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2183,
  "plaintext_sha256": "2892615036ab8c5c4759842b6d574956cec9bc39b1c14519e0ceb8d3d00f0bb4",
  "salt_hex": "e18c779e46efd923ad1d290c1d2184ca1e5bf8681ddb6b1eaf4808249587f399",
  "nonce_hex": "ad4c93c8c336d7c3564e4b56",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001023|2027-01-24T00:00:00Z|2892615036ab8c5c4759842b6d574956cec9bc39b1c14519e0ceb8d3d00f0bb4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001023 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
