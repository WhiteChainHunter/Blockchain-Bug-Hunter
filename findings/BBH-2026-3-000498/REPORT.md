# [BBH-2026-3-000498] S3 Low — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000498` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `6342b67e3a3389707ca33f961ab298900540d2d39d19091cb581a96dbe52104b` |
| **Plaintext Size** | `3135` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000498",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3135,
  "plaintext_sha256": "6342b67e3a3389707ca33f961ab298900540d2d39d19091cb581a96dbe52104b",
  "salt_hex": "ca6ba773dddf1dba2df15fc81a447766c4a5c112c6023f2d45f211626b1d696d",
  "nonce_hex": "9538a64ae69becbcbb833ede",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000498|2027-06-23T00:00:00Z|6342b67e3a3389707ca33f961ab298900540d2d39d19091cb581a96dbe52104b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000498 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
