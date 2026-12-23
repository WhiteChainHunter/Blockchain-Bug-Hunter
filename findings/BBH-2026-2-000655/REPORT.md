# [BBH-2026-2-000655] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000655` |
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
| **Plaintext Commitment (`SHA-256`)** | `e62e2ae0fda25a30dcd33d1f61db5732bcbb388fbb4e9a6a154fdfd8456b4b73` |
| **Plaintext Size** | `1696` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000655",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1696,
  "plaintext_sha256": "e62e2ae0fda25a30dcd33d1f61db5732bcbb388fbb4e9a6a154fdfd8456b4b73",
  "salt_hex": "221a0076a1b7bd45e3e8758c56d8d3155fcd349320d3474996bfb521095d86e9",
  "nonce_hex": "b92ff9e240b73c060b5bf503",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000655|2027-06-23T00:00:00Z|e62e2ae0fda25a30dcd33d1f61db5732bcbb388fbb4e9a6a154fdfd8456b4b73",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000655 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
