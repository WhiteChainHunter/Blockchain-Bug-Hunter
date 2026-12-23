# [BBH-2026-2-000493] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000493` |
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
| **Plaintext Commitment (`SHA-256`)** | `3623d9765b797bbb17384c596112cb34cd375b2b084930549d5cd3c2d56826d2` |
| **Plaintext Size** | `4284` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000493",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4284,
  "plaintext_sha256": "3623d9765b797bbb17384c596112cb34cd375b2b084930549d5cd3c2d56826d2",
  "salt_hex": "863c3c23f08ea1bae8927f6a1c741e39c577053e79f3edcfc8be93ba901a1cb6",
  "nonce_hex": "96e82e6b6537fb536c2e146d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000493|2027-06-23T00:00:00Z|3623d9765b797bbb17384c596112cb34cd375b2b084930549d5cd3c2d56826d2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000493 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
