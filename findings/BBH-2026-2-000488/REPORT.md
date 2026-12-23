# [BBH-2026-2-000488] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000488` |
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
| **Plaintext Commitment (`SHA-256`)** | `26faaaa859a8bd09377292499c80baf443250e796679f7ae5d47efbcd31f93ff` |
| **Plaintext Size** | `3716` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000488",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3716,
  "plaintext_sha256": "26faaaa859a8bd09377292499c80baf443250e796679f7ae5d47efbcd31f93ff",
  "salt_hex": "b4b5621b02cd14bf6bec922320a7c8406a04574b35424a1c186e17356b64878b",
  "nonce_hex": "c36def424ddd8869b1978368",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000488|2027-06-23T00:00:00Z|26faaaa859a8bd09377292499c80baf443250e796679f7ae5d47efbcd31f93ff",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000488 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
