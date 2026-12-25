# [BBH-2026-2-001070] S2 Medium — Sealed (`DASH-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `dashpay/dash` (`v23.x`, commit `042fd8e5b3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001070` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [dashpay/dash](https://github.com/dashpay/dash) |
| **Pinned Commit** | `042fd8e5b31847ba850fb12407f8db4a170514c8` (`v23.x`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:17:57Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `DASH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8b35ab3dd836f3bdd86d33d2c965d9f3db8abcafc03daa4399ab986524d10f91` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `729f0f8da2d45ca0848dd6a38a6afdb9a2d13e8019e2125e6511d3780d6584e2` |
| **Plaintext Size** | `2574` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001070",
  "key_id": "DASH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8b35ab3dd836f3bdd86d33d2c965d9f3db8abcafc03daa4399ab986524d10f91",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:57Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2574,
  "plaintext_sha256": "729f0f8da2d45ca0848dd6a38a6afdb9a2d13e8019e2125e6511d3780d6584e2",
  "salt_hex": "3e4522beb76b68e59903818643e22df6a2c28087226d7669153481b49665f3e4",
  "nonce_hex": "b0132366b64a2094c573edd2",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001070|2027-01-25T00:00:00Z|729f0f8da2d45ca0848dd6a38a6afdb9a2d13e8019e2125e6511d3780d6584e2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001070 --key-hex <256-hex-char-DASH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DASH-2026 --key-hex <256-hex-char-DASH-2026-key> --write
```
