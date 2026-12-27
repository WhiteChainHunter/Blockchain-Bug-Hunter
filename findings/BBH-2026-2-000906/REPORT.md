# [BBH-2026-2-000906] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000906` |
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
| **Plaintext Commitment (`SHA-256`)** | `aaa6ca0f0af9362bdbd8e0f353bb37174137ac8382572d9f4dec621fd2bd4730` |
| **Plaintext Size** | `2921` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000906",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2921,
  "plaintext_sha256": "aaa6ca0f0af9362bdbd8e0f353bb37174137ac8382572d9f4dec621fd2bd4730",
  "salt_hex": "b43dcd834488718810f09b44e8092e9cda3b258def5127adebf2742a049b0b52",
  "nonce_hex": "2c9e7fe9ca94f08487792267",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000906|2027-01-11T00:00:00Z|aaa6ca0f0af9362bdbd8e0f353bb37174137ac8382572d9f4dec621fd2bd4730",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000906 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
