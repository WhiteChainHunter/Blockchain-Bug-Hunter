# [BBH-2026-2-000909] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000909` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-27T05:51:31Z` -> Scheduled Unlock `2027-01-11`) |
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
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3294,
  "plaintext_sha256": "09352525a6b75884a9e8a7666846128392aa35b479a03e0bf3447beb3ce1596b",
  "salt_hex": "771ebe622ce40766d1e565934a3fb22f852ce2d1a6688029ef17b4f9e7f81b31",
  "nonce_hex": "8e774646425892776a066da8",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000909|2027-01-11T00:00:00Z|09352525a6b75884a9e8a7666846128392aa35b479a03e0bf3447beb3ce1596b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000909 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
