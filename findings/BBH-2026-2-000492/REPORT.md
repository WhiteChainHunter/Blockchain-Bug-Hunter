# [BBH-2026-2-000492] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000492` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `39fe97dce82b65b24ec677f959da03e1e6c1faf11910cc7e3bf7cd710e45b7b4` |
| **Plaintext Size** | `4724` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000492",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4724,
  "plaintext_sha256": "39fe97dce82b65b24ec677f959da03e1e6c1faf11910cc7e3bf7cd710e45b7b4",
  "salt_hex": "a56774876f68560575728e14932630cef6818e536bc9f9357398c2341085e65d",
  "nonce_hex": "2752ae02c5774d26ba0ff277",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000492|2027-06-23T00:00:00Z|39fe97dce82b65b24ec677f959da03e1e6c1faf11910cc7e3bf7cd710e45b7b4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000492 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
