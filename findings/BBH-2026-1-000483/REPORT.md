# [BBH-2026-1-000483] S1 High — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000483` |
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
| **Plaintext Commitment (`SHA-256`)** | `10a12e9c36acc29cc54b38c28fd07f5c34e6a3d91ba1c2698dba9508aa4c6b57` |
| **Plaintext Size** | `3625` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000483",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3625,
  "plaintext_sha256": "10a12e9c36acc29cc54b38c28fd07f5c34e6a3d91ba1c2698dba9508aa4c6b57",
  "salt_hex": "a5fe08b0ef9c7d4859ca977bf6fcee6884f89e112b8590e84b501042c1915f0b",
  "nonce_hex": "01c8d5f32840f5e39bfc01a2",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000483|2027-06-23T00:00:00Z|10a12e9c36acc29cc54b38c28fd07f5c34e6a3d91ba1c2698dba9508aa4c6b57",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000483 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
