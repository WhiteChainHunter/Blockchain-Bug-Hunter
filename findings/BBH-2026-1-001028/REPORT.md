# [BBH-2026-1-001028] S1 High — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001028` |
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
| **Plaintext Commitment (`SHA-256`)** | `b4af0a940ebfac25ef58ad646ad25aef60958f9a56ee473783ccb3a532a63df2` |
| **Plaintext Size** | `1577` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001028",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1577,
  "plaintext_sha256": "b4af0a940ebfac25ef58ad646ad25aef60958f9a56ee473783ccb3a532a63df2",
  "salt_hex": "c36485261ccc38652f47af61d96631556bf8ebe9a88f1f9309f5c6d1ba0bda9c",
  "nonce_hex": "eef3b9843cfee9456a79b3e7",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001028|2027-01-24T00:00:00Z|b4af0a940ebfac25ef58ad646ad25aef60958f9a56ee473783ccb3a532a63df2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001028 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
