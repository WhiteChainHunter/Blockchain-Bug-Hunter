# [BBH-2026-2-000906] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000906` |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 2921,
  "plaintext_sha256": "aaa6ca0f0af9362bdbd8e0f353bb37174137ac8382572d9f4dec621fd2bd4730",
  "salt_hex": "c8a385fa19c1064ea42e6403866d70ba77e559976714a502a5517def8ca277bf",
  "nonce_hex": "06647cc4312ae25ca17bf3ef",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000906|2027-01-31T00:00:00Z|aaa6ca0f0af9362bdbd8e0f353bb37174137ac8382572d9f4dec621fd2bd4730",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000906 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
