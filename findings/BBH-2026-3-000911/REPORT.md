# [BBH-2026-3-000911] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000911` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `a23a99d0e9a1b7666a3b8d96e2dd8f8778d824d8f0ad741654228cd41ef2112c` |
| **Plaintext Size** | `2312` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000911",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2312,
  "plaintext_sha256": "a23a99d0e9a1b7666a3b8d96e2dd8f8778d824d8f0ad741654228cd41ef2112c",
  "salt_hex": "aae7a736e1f07f25aa388ddff03f368742512f46acdb92c928515734bdc41d30",
  "nonce_hex": "0d5ba8c7a4c898c28c89ff05",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000911|2027-01-07T00:00:00Z|a23a99d0e9a1b7666a3b8d96e2dd8f8778d824d8f0ad741654228cd41ef2112c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000911 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
