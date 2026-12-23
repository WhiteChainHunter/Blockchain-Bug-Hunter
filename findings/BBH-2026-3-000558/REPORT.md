# [BBH-2026-3-000558] S3 Low — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000558` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BAB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `04dbae127ed750cbab550a17d23bf8736f37d9c0270a9f4746b2c501eaf9c6a3` |
| **Plaintext Size** | `1526` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000558",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1526,
  "plaintext_sha256": "04dbae127ed750cbab550a17d23bf8736f37d9c0270a9f4746b2c501eaf9c6a3",
  "salt_hex": "d1d13fb2654f86375a4061195a4c248b90aad21f3eb0775b001613384d00a1d4",
  "nonce_hex": "dd0c085e9e55e649c03970cf",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000558|2027-06-23T00:00:00Z|04dbae127ed750cbab550a17d23bf8736f37d9c0270a9f4746b2c501eaf9c6a3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000558 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
