# [BBH-2026-1-000482] S1 High — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000482` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [kaspanet/rusty-kaspa](https://github.com/kaspanet/rusty-kaspa) |
| **Pinned Commit** | `2607c4629fe3eddad4e957247c6955358fc96e04` (`v2.3.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-v596-xhgr-7pg9](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `KASPA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5cd0133926dd22a73396ab5f5442222f6798d2de526848f19d51473ba4d8b5aa` |
| **Plaintext Size** | `3522` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000482",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3522,
  "plaintext_sha256": "5cd0133926dd22a73396ab5f5442222f6798d2de526848f19d51473ba4d8b5aa",
  "salt_hex": "c184b3716154de9e2018ee12764170ada376aa259f828a755236b8e0075ff55d",
  "nonce_hex": "d28eb51fa58eb9fe31ca1561",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000482|2027-06-23T00:00:00Z|5cd0133926dd22a73396ab5f5442222f6798d2de526848f19d51473ba4d8b5aa",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000482 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
