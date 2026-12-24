# [BBH-2026-1-001032] S1 High — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001032` |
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
| **Plaintext Commitment (`SHA-256`)** | `19cabfd15c840657e53024f0a42ce5e653e60f22282504ff2e6bdb3fe2c503b7` |
| **Plaintext Size** | `1608` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001032",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1608,
  "plaintext_sha256": "19cabfd15c840657e53024f0a42ce5e653e60f22282504ff2e6bdb3fe2c503b7",
  "salt_hex": "04ff0ac091492f55f28541653805b848d7dfdae9501a3f3e1044e0ade44f5b95",
  "nonce_hex": "4b53d10d02427f14ec088c4c",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001032|2027-01-24T00:00:00Z|19cabfd15c840657e53024f0a42ce5e653e60f22282504ff2e6bdb3fe2c503b7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001032 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
