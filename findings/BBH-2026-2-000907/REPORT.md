# [BBH-2026-2-000907] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000907` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 35 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-01-31`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `acknowledged` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b2fc59a8671e8346ea560a0a9cab4bb49e3f886f5683d89ceaf5ffba48edc345` |
| **Plaintext Size** | `2921` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000907",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 2921,
  "plaintext_sha256": "b2fc59a8671e8346ea560a0a9cab4bb49e3f886f5683d89ceaf5ffba48edc345",
  "salt_hex": "3020cbdb4f2f76fa65eb5f673221942fd910555d366dd717eb0bedbd03579373",
  "nonce_hex": "37f3b56f307a112d0ee285ab",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000907|2027-01-31T00:00:00Z|b2fc59a8671e8346ea560a0a9cab4bb49e3f886f5683d89ceaf5ffba48edc345",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000907 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
