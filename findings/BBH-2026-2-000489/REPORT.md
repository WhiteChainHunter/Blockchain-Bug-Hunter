# [BBH-2026-2-000489] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000489` |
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
| **Plaintext Commitment (`SHA-256`)** | `9dbb4c579e96a1202f764d69a389592a5eec73bd0579815c7d49c75a3b0243db` |
| **Plaintext Size** | `3055` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000489",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3055,
  "plaintext_sha256": "9dbb4c579e96a1202f764d69a389592a5eec73bd0579815c7d49c75a3b0243db",
  "salt_hex": "d820117f57c17b3b05de1fad8919a85378c6be382fd5c3645c385d6596c2ca93",
  "nonce_hex": "b5e18fa57ede6eacae78231c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000489|2027-06-23T00:00:00Z|9dbb4c579e96a1202f764d69a389592a5eec73bd0579815c7d49c75a3b0243db",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000489 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
