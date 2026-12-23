# [BBH-2026-2-000536] S2 Medium — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000536` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `AVL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0a100c033ea8706f3a3d50d2028ec4afe6572e80fdc143053e6636fe1d146093` |
| **Plaintext Size** | `1731` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000536",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1731,
  "plaintext_sha256": "0a100c033ea8706f3a3d50d2028ec4afe6572e80fdc143053e6636fe1d146093",
  "salt_hex": "c4344f374a2545693ffae8d725975bbbc87b8bf5bb742a3dda2d57c0830bbcdf",
  "nonce_hex": "128f10fdb5b50c749c69a430",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000536|2027-06-23T00:00:00Z|0a100c033ea8706f3a3d50d2028ec4afe6572e80fdc143053e6636fe1d146093",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000536 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
