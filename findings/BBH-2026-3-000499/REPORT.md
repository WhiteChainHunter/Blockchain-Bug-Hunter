# [BBH-2026-3-000499] S3 Low — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000499` |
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
| **Plaintext Commitment (`SHA-256`)** | `7514b74723dd1de5dff99e4de464c79bb52635000ef2941b96b6c5b778419251` |
| **Plaintext Size** | `3410` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000499",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3410,
  "plaintext_sha256": "7514b74723dd1de5dff99e4de464c79bb52635000ef2941b96b6c5b778419251",
  "salt_hex": "608d243b7f457c99fbd2136405bc3de800e041859084357b850672c40f0dbcfb",
  "nonce_hex": "5f0d7d4394828165293196a5",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000499|2027-06-23T00:00:00Z|7514b74723dd1de5dff99e4de464c79bb52635000ef2941b96b6c5b778419251",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000499 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
