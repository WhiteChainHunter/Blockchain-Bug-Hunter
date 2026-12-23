# [BBH-2026-3-000502] S3 Low — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000502` |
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
| **Plaintext Commitment (`SHA-256`)** | `d8a224d805edf0c82b16c84d62471e1b014cba0cc760d153da843474b53a0991` |
| **Plaintext Size** | `2704` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000502",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2704,
  "plaintext_sha256": "d8a224d805edf0c82b16c84d62471e1b014cba0cc760d153da843474b53a0991",
  "salt_hex": "54572b4805c2d3fb7273d61ecab62d8d1b5655df589379dcee0d4d0fa3b30e7c",
  "nonce_hex": "b19a8c34f4b8061a3f314f37",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000502|2027-06-23T00:00:00Z|d8a224d805edf0c82b16c84d62471e1b014cba0cc760d153da843474b53a0991",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000502 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
