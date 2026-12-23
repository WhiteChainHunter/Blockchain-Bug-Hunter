# [BBH-2026-2-000495] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000495` |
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
| **Plaintext Commitment (`SHA-256`)** | `20444e760997b80876e41bf2fdd51d4904e7bca9d51a389d4095daa7eb002ff3` |
| **Plaintext Size** | `5171` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000495",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5171,
  "plaintext_sha256": "20444e760997b80876e41bf2fdd51d4904e7bca9d51a389d4095daa7eb002ff3",
  "salt_hex": "7dd993cc582ff833e59c4377b30e53b0e870dce560c71bd341c6c34af55608b1",
  "nonce_hex": "fc97f76f68248648581c78de",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000495|2027-06-23T00:00:00Z|20444e760997b80876e41bf2fdd51d4904e7bca9d51a389d4095daa7eb002ff3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000495 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
