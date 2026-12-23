# [BBH-2026-3-000748] S3 Low — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000748` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `66e799428915604464f1ee90c1d0fb6fe68eb7bb11fa29a53220f964993d5c89` |
| **Plaintext Size** | `1179` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000748",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1179,
  "plaintext_sha256": "66e799428915604464f1ee90c1d0fb6fe68eb7bb11fa29a53220f964993d5c89",
  "salt_hex": "f015c7d54ff16a99929a371b675a756a0ba000ce58a9477d9f5ad8dc5d7d1085",
  "nonce_hex": "4f4bbc2c02658498b0223d17",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000748|2027-01-07T00:00:00Z|66e799428915604464f1ee90c1d0fb6fe68eb7bb11fa29a53220f964993d5c89",
  "ciphertext_b64": "NBjYLnWsIEiBWj8yG4Hmk5O3DhPIrLy6wsJXmxOaQcQGqwE+TmTyNda3AmxDXPDgdOqjO0LikEs5q/MUuJT3m7qqeQfikJJj2bjz438PhOLTRHfla0BAz+5Q+GkjUVewmQbNWWYP3iOvk2mKIwBIFvTRVxISWvDxZ8uMrpEN/9LtEDFEG/e5+bG5Wn3cRhQLQgyjbEE07b/Awt2PhohAsH3o0HrbrIRRAghSg/0B8PaucLfDXF53YANzF/2pw4b3HZbeF83p+8Vqm+eJO39cbT+BoE64/gTvvXq/lq/GajZp75qgjxMfcnR2fuYgt5FghKGPsCjBksMOwFKF7qC8Bn1eQHEMKMUb0nVjF0RN1NKdQYReoH+Pc82qnGZFkF/WI+S0G7ytuJSv21qyB+/uFP4mYd7VX62Cz6y0RRoctAr+2hdZBywiISlmuBP5sOnw0cHbIMhiazYr16x9gGS2TaeU9wzu9ktiA1kAW3ycW6tZujwCLIVnjkBsqQIL067y+DIyF6S1hhoApKF94IQ08wlwyViVdvNJi8qRbuRJZMGdQLZWwmlMx/ULiDXctmnGPlyTS3kkzze118my+L2yVD4fmNjx5h2BruZ3NUOego4he/qWS27JvRUjhbmAvzygh6xUunzpuc02WmVSN3AI/4k+9P0Xz1S8sKDFLmcqsBZSrjvcxpukeOYo7MtQDfyKTc4JcAJiHKGy+GT86+46eZu8PgRI2W+YyxSaplP4V5YbvrlqRVFLRqZzGFtV/s2olHg9swkvVFXzZbVx2w0lLVYerFF5KkMNfTOWkkRm0YkkS7SxBuWiiVhUu4+/T10Me6tV4SaRbzl/5XEirdq9QxPnW3B7wRQNfRPq+3ACokV6S7Vi9+yAjcbnH9VTHrJMN3ny8TFc5TA/rwMbJ5WrtBKphjvHVtXypZTYZHHpGtO0DYv3Ah0Pmsz1BvBn+mtCxK0O1xtI1XjXN8n5t3sUeoZsO9iOkak5ggGG7z/zUVfsCLJvWaYKHMZyy+W+VlJGe8f+enth2ZFkhhKFXuv/g+m2Qknf8sDTKvdkC+v/ioUBsRl4PX3UhrBU5TZ1agk3U3eO3Y9XTs1n/gLNro9jWtU2HewukvGjpK/ViaaHyR99Qm8VVBlcBICE7n+y4B/8t5KZhIwS+00zZjBS1JOsqrIcpmN9MTjcFD1gPKeR6/lIFBrwLr4b6yI8kr23nOFS3n8NgDmiKs47LG0ugIpssezC4BDWWQzwI8H5Qb4Cr8F1PlAUCD2ugvBsL0vXEoZo58Iu2wzACi3YBlp2LPXD91VsynB2VwQ/1nEuknellPEAH+n7liTdb7OWKtqQD3zAPaFfGa7+mGuaNheRrUGDpsfxD2NxCVjoMmJRitlPCo8ZGrHCjwGk9JcJrSGEPWgVcodTzYzlX9z1a2JBVScE2XrYB+j2IB1Mz2L6jn7iyt56aXaRJPcLoHwAnOFpqhJ8KfS1OA0obKB5sU5ZDHXb1j+UfT3hWrODqOR0C1JaOwxfaWIutCYP7blcIQ/usWf54Yo3I604AyY8VjAQTVjbSZ9zqTt+mWOIK60sADfBwBNY+aCVTphPGbfWyw=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000748 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
