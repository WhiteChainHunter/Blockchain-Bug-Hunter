# [BBH-2026-1-000484] S1 High — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000484` |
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
| **Plaintext Commitment (`SHA-256`)** | `df474e7bb786e8af69182ae00416b1ec5d770c33b5f5b32b871763e5f1a96b3b` |
| **Plaintext Size** | `5293` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000484",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5293,
  "plaintext_sha256": "df474e7bb786e8af69182ae00416b1ec5d770c33b5f5b32b871763e5f1a96b3b",
  "salt_hex": "e4596ae2db0618c129417fe85fa87d439c4d2c31296d8e761ce408f9ad6bebd1",
  "nonce_hex": "ccdf11159d565ce57bfc8086",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000484|2027-06-23T00:00:00Z|df474e7bb786e8af69182ae00416b1ec5d770c33b5f5b32b871763e5f1a96b3b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000484 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
