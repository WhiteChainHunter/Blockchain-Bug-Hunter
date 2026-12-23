# [BBH-2026-0-000479] S0 Critical — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000479` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `001fc55f0d1cff66ce96cdcb000f965c7287e9535f2ee0b3fe0b141af252ca75` |
| **Plaintext Size** | `5103` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000479",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5103,
  "plaintext_sha256": "001fc55f0d1cff66ce96cdcb000f965c7287e9535f2ee0b3fe0b141af252ca75",
  "salt_hex": "dfb38312efbc521b13f64ac8329d93df7f8521483a2e0e48be8f65ac3ec41617",
  "nonce_hex": "61e2210211aac83c8889914f",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000479|2027-06-23T00:00:00Z|001fc55f0d1cff66ce96cdcb000f965c7287e9535f2ee0b3fe0b141af252ca75",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000479 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
