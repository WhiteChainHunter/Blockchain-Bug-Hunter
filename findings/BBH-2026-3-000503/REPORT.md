# [BBH-2026-3-000503] S3 Low — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000503` |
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
| **Plaintext Commitment (`SHA-256`)** | `aec0bf0bc9d71647fe13132eb7f8b0d2a48236914fa92e0ed60b18d851754f78` |
| **Plaintext Size** | `4440` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000503",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4440,
  "plaintext_sha256": "aec0bf0bc9d71647fe13132eb7f8b0d2a48236914fa92e0ed60b18d851754f78",
  "salt_hex": "6e34b0fa168bd83586ca8df973379093cdb49a4f4eccd7d20a3656197a119666",
  "nonce_hex": "b8fd68015a9dd53f7850b029",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000503|2027-06-23T00:00:00Z|aec0bf0bc9d71647fe13132eb7f8b0d2a48236914fa92e0ed60b18d851754f78",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000503 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
