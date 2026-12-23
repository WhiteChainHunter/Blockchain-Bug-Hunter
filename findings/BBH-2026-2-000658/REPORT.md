# [BBH-2026-2-000658] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000658` |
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
| **Plaintext Commitment (`SHA-256`)** | `8831eced280f9dc2e820cd6787a24e47fdb8a430e189b960b8356251b91ede86` |
| **Plaintext Size** | `1560` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000658",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1560,
  "plaintext_sha256": "8831eced280f9dc2e820cd6787a24e47fdb8a430e189b960b8356251b91ede86",
  "salt_hex": "cc0f23f40470680c48c718d9699a4821f184011a23241f2cb74ed679cd08be53",
  "nonce_hex": "a0ce868e97949321402ffd13",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000658|2027-06-23T00:00:00Z|8831eced280f9dc2e820cd6787a24e47fdb8a430e189b960b8356251b91ede86",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000658 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
