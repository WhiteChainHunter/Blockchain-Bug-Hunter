# [BBH-2026-0-001025] S0 Critical — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001025` |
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
| **Plaintext Commitment (`SHA-256`)** | `4ccec32faef09bdc3de06135bcf0854091b5665cbdd4918b58d034ba2298595e` |
| **Plaintext Size** | `1761` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001025",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1761,
  "plaintext_sha256": "4ccec32faef09bdc3de06135bcf0854091b5665cbdd4918b58d034ba2298595e",
  "salt_hex": "1c37d1aa21fcb3cc03c4669421fea10b69af4f8b14b6198edb939080aa55fabb",
  "nonce_hex": "88dc414e0959e8e8e1320d65",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001025|2027-01-24T00:00:00Z|4ccec32faef09bdc3de06135bcf0854091b5665cbdd4918b58d034ba2298595e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001025 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
