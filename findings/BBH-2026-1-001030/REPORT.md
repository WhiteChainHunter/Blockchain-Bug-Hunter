# [BBH-2026-1-001030] S1 High — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001030` |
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
| **Plaintext Commitment (`SHA-256`)** | `28a24dc39f091d70993c6cee16740b2661f811ee2d6f8c588d0e01687339e225` |
| **Plaintext Size** | `1608` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001030",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1608,
  "plaintext_sha256": "28a24dc39f091d70993c6cee16740b2661f811ee2d6f8c588d0e01687339e225",
  "salt_hex": "58f8e96659e1df4e6c7d0a3571d96cb6917560db882adfd5561035820aca488c",
  "nonce_hex": "2da2e4ad65e041ecd0084b92",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001030|2027-01-24T00:00:00Z|28a24dc39f091d70993c6cee16740b2661f811ee2d6f8c588d0e01687339e225",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001030 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
