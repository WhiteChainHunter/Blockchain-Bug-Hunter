# [BBH-2026-1-000880] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000880` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 3886,
  "plaintext_sha256": "d9005a0ee3c4b091554c69650e2efa94eb1f24853058bc03bf53177c52123749",
  "salt_hex": "462cf8f7f8f208839dbfbbd2ac116705734aa097c04512af235b6b667a516642",
  "nonce_hex": "6a2a57368cedbbfa85f2ef24",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000880|2027-02-28T00:00:00Z|d9005a0ee3c4b091554c69650e2efa94eb1f24853058bc03bf53177c52123749",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000880 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
