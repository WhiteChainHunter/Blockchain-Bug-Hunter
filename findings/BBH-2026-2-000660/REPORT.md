# [BBH-2026-2-000660] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000660` |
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
| **Plaintext Commitment (`SHA-256`)** | `9ab3e4627f30efa8aa3523661fedcd68a3e1cb43a2e5a4ae8c0214c3365525d6` |
| **Plaintext Size** | `1508` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000660",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1508,
  "plaintext_sha256": "9ab3e4627f30efa8aa3523661fedcd68a3e1cb43a2e5a4ae8c0214c3365525d6",
  "salt_hex": "6f005ff1b5b1c79bfa6183b32d6997a7e98e1f7f94e2a1b7e274d71c0ac689bc",
  "nonce_hex": "7c24daed61e66f61d16c75a3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000660|2027-06-23T00:00:00Z|9ab3e4627f30efa8aa3523661fedcd68a3e1cb43a2e5a4ae8c0214c3365525d6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000660 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
