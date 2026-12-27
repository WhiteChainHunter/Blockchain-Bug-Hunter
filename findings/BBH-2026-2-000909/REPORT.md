# [BBH-2026-2-000909] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000909` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 35 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-01-31`) |
| **Disclosure Channel** | Resolved upstream in [armaxcoincore/armax-coin#93](https://github.com/armaxcoincore/armax-coin/pull/93) |
| **Current Status** | `fixed` ([PR #93](https://github.com/armaxcoincore/armax-coin/pull/93)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `09352525a6b75884a9e8a7666846128392aa35b479a03e0bf3447beb3ce1596b` |
| **Plaintext Size** | `3294` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000909",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 3294,
  "plaintext_sha256": "09352525a6b75884a9e8a7666846128392aa35b479a03e0bf3447beb3ce1596b",
  "salt_hex": "f74c9ca9f3a2dced471ec0ecc88cad7e16c1805885e49db54e300e5c5cbf95b8",
  "nonce_hex": "6b9d47ac5bb1de25a2f31522",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000909|2027-01-31T00:00:00Z|09352525a6b75884a9e8a7666846128392aa35b479a03e0bf3447beb3ce1596b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000909 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
