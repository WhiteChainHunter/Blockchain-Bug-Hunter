# [BBH-2026-1-000880] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000880` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d9005a0ee3c4b091554c69650e2efa94eb1f24853058bc03bf53177c52123749` |
| **Plaintext Size** | `3886` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000880",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3886,
  "plaintext_sha256": "d9005a0ee3c4b091554c69650e2efa94eb1f24853058bc03bf53177c52123749",
  "salt_hex": "4931dee9d6869f1eee898fb758116a0d669120bfe514f0c5074db85416dc7be9",
  "nonce_hex": "33c8da0e151c44595ea4d069",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000880|2027-01-07T00:00:00Z|d9005a0ee3c4b091554c69650e2efa94eb1f24853058bc03bf53177c52123749",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000880 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
