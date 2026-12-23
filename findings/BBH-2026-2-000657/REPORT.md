# [BBH-2026-2-000657] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000657` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `bd2890bafd570820b4c97db2c2e5d920b2ae5ad6cbacc6584393ae5f762a95ee` |
| **Plaintext Size** | `1652` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000657",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1652,
  "plaintext_sha256": "bd2890bafd570820b4c97db2c2e5d920b2ae5ad6cbacc6584393ae5f762a95ee",
  "salt_hex": "1114bc1bec794bbd6046132a1198bc5b6ca7091f9eab4b2ed3e03e68162092a6",
  "nonce_hex": "9e5e2174dafb358852788417",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000657|2027-06-23T00:00:00Z|bd2890bafd570820b4c97db2c2e5d920b2ae5ad6cbacc6584393ae5f762a95ee",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000657 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
