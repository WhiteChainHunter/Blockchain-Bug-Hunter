# [BBH-2026-3-000557] S3 Low — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000557` |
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
| **Plaintext Commitment (`SHA-256`)** | `66c63a6e4a25872437a50b8a45548130e2a55a916dbff73d43ab6ea4989cbc8b` |
| **Plaintext Size** | `1620` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000557",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1620,
  "plaintext_sha256": "66c63a6e4a25872437a50b8a45548130e2a55a916dbff73d43ab6ea4989cbc8b",
  "salt_hex": "441f6c664e28af5f0766c2b2394709b68e5bddd1078ca969aca3318e30afdd85",
  "nonce_hex": "6bc4c2e0de95c2a9c6487dad",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000557|2027-06-23T00:00:00Z|66c63a6e4a25872437a50b8a45548130e2a55a916dbff73d43ab6ea4989cbc8b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000557 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
