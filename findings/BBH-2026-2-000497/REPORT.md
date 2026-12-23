# [BBH-2026-2-000497] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000497` |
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
| **Plaintext Commitment (`SHA-256`)** | `c16b382f03862d8f6df173d3a49dc0608e69b9f79e7dc073b7a475514f1153f7` |
| **Plaintext Size** | `4494` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000497",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4494,
  "plaintext_sha256": "c16b382f03862d8f6df173d3a49dc0608e69b9f79e7dc073b7a475514f1153f7",
  "salt_hex": "0aba8772ceaa2f3a10318a2e7c4ffbc7cc0fa1fdd3bb43b643fc29c0e7895e39",
  "nonce_hex": "ca206f47418943cce9983c2e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000497|2027-06-23T00:00:00Z|c16b382f03862d8f6df173d3a49dc0608e69b9f79e7dc073b7a475514f1153f7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000497 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
