# [BBH-2026-2-000906] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000906` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [armaxcore/armaxcoin](https://github.com/armaxcore/armaxcoin) |
| **Pinned Commit** | `926fc8ccc6b1ff559f78d3bd23e2f65afe93c436` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:21Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([armaxcore/armaxcoin#3](https://github.com/armaxcore/armaxcoin/issues/3); PVR disabled on target repo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d1f9da3bb40e982cd993d42a4fbda5fbab67d6c16d9467f0ebfa48251103211a` |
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
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2921,
  "plaintext_sha256": "aaa6ca0f0af9362bdbd8e0f353bb37174137ac8382572d9f4dec621fd2bd4730",
  "salt_hex": "7b08499092597251d19cefa6701644e35b54fd46fa5b5157ec1d6324f9d04668",
  "nonce_hex": "50c771700a2d5cadbb681a91",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000906|2027-01-07T00:00:00Z|aaa6ca0f0af9362bdbd8e0f353bb37174137ac8382572d9f4dec621fd2bd4730",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000906 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
