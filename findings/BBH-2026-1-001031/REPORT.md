# [BBH-2026-1-001031] S1 High — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001031` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `2dd31ba2720a80b38dc2dd58161d835b1d282009f702bfe0750f69fd3cbed519` |
| **Plaintext Size** | `1522` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001031",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1522,
  "plaintext_sha256": "2dd31ba2720a80b38dc2dd58161d835b1d282009f702bfe0750f69fd3cbed519",
  "salt_hex": "2629f9ae1fa110801694fee9cfbf2b528d58d00258c1a2d2a68974451275e967",
  "nonce_hex": "92a6216e031e74ba0ff37ab7",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001031|2027-01-24T00:00:00Z|2dd31ba2720a80b38dc2dd58161d835b1d282009f702bfe0750f69fd3cbed519",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001031 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
