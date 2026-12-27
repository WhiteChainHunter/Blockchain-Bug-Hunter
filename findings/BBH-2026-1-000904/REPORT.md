# [BBH-2026-1-000904] S1 High — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000904` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-27T05:51:31Z` -> Scheduled Unlock `2027-01-11`) |
| **Disclosure Channel** | Resolved upstream in [armaxcoincore/armax-coin#92](https://github.com/armaxcoincore/armax-coin/pull/92) |
| **Current Status** | `fixed` ([PR #92](https://github.com/armaxcoincore/armax-coin/pull/92)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e687988db325fff2794e892cebb6fad370e26a3a4074ff2a80fe7305490d6fd9` |
| **Plaintext Size** | `3551` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000904",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3551,
  "plaintext_sha256": "e687988db325fff2794e892cebb6fad370e26a3a4074ff2a80fe7305490d6fd9",
  "salt_hex": "787cdfa00c16d0453ffd734faa737a054e4057c2a6937f7f5cdc593546bccd13",
  "nonce_hex": "e29d594001664eacfc7b1a47",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000904|2027-01-11T00:00:00Z|e687988db325fff2794e892cebb6fad370e26a3a4074ff2a80fe7305490d6fd9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000904 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
