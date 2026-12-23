# [BBH-2026-1-000485] S1 High — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000485` |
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
| **Plaintext Commitment (`SHA-256`)** | `0dc14418313a03c4735b98025f63e488d259d8da49043755a1a26474c8c16f04` |
| **Plaintext Size** | `2913` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000485",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2913,
  "plaintext_sha256": "0dc14418313a03c4735b98025f63e488d259d8da49043755a1a26474c8c16f04",
  "salt_hex": "2a23839062a4558b1e461695e59aa9d6e9cdbe673f526135e00cfc1e87d9f0b5",
  "nonce_hex": "97d3583d0cfa4d7fa9352ba9",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000485|2027-06-23T00:00:00Z|0dc14418313a03c4735b98025f63e488d259d8da49043755a1a26474c8c16f04",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000485 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
