# [BBH-2026-2-000887] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000887` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `8401529d044ab31b9e0b0f887dfba34560dead653fdee643dea2fd6f8e68da65` |
| **Plaintext Size** | `3037` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000887",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 3037,
  "plaintext_sha256": "8401529d044ab31b9e0b0f887dfba34560dead653fdee643dea2fd6f8e68da65",
  "salt_hex": "9a5343b20b83d1786b289e1014a41fb277e041f2e546abc43665c830fdb4f273",
  "nonce_hex": "effe65cd8153605855a5a56a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000887|2027-02-28T00:00:00Z|8401529d044ab31b9e0b0f887dfba34560dead653fdee643dea2fd6f8e68da65",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000887 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
