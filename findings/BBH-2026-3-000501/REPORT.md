# [BBH-2026-3-000501] S3 Low — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000501` |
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
| **Plaintext Commitment (`SHA-256`)** | `57b58cc578ca3b081b71a41696dd02aa284ab4526e29c9d36621a019e8cd7faf` |
| **Plaintext Size** | `3254` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000501",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3254,
  "plaintext_sha256": "57b58cc578ca3b081b71a41696dd02aa284ab4526e29c9d36621a019e8cd7faf",
  "salt_hex": "4a634f7ff4be94984cdfe4ba0278d5b993b013e87f48be4c4a8ab7681b8ef940",
  "nonce_hex": "fc9749f015401cba76e3aa81",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000501|2027-06-23T00:00:00Z|57b58cc578ca3b081b71a41696dd02aa284ab4526e29c9d36621a019e8cd7faf",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000501 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
