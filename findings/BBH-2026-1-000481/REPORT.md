# [BBH-2026-1-000481] S1 High — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000481` |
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
| **Plaintext Commitment (`SHA-256`)** | `8e11bb2e79d9fa6ebb49fe320089f723e414322cdea89de41480a25b1a47297d` |
| **Plaintext Size** | `5170` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000481",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5170,
  "plaintext_sha256": "8e11bb2e79d9fa6ebb49fe320089f723e414322cdea89de41480a25b1a47297d",
  "salt_hex": "ce0f2bc8990c54c0efad7d351fe2b7a8a81cf291aa45d1c647cc79642102c6df",
  "nonce_hex": "53eb206f260fb1516d2711eb",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000481|2027-06-23T00:00:00Z|8e11bb2e79d9fa6ebb49fe320089f723e414322cdea89de41480a25b1a47297d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000481 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
