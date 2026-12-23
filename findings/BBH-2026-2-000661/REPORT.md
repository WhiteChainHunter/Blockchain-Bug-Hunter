# [BBH-2026-2-000661] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000661` |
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
| **Plaintext Commitment (`SHA-256`)** | `26b00c87988cabd09d5957a3c8d631b3bb3759147341a84104e5764fb39255d6` |
| **Plaintext Size** | `4762` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000661",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4762,
  "plaintext_sha256": "26b00c87988cabd09d5957a3c8d631b3bb3759147341a84104e5764fb39255d6",
  "salt_hex": "f72ec1405e9c521958882ab974135530af3c9df18efbfd8592d8dfb701f4b865",
  "nonce_hex": "1594b419ddb6f37d4bc5faeb",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000661|2027-06-23T00:00:00Z|26b00c87988cabd09d5957a3c8d631b3bb3759147341a84104e5764fb39255d6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000661 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
