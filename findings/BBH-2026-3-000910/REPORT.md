# [BBH-2026-3-000910] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000910` |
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
| **Plaintext Commitment (`SHA-256`)** | `c46857418be57cf1f11e5ca2182af92344abf967a29e9ef770a8cb54ffe28c10` |
| **Plaintext Size** | `2296` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000910",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2296,
  "plaintext_sha256": "c46857418be57cf1f11e5ca2182af92344abf967a29e9ef770a8cb54ffe28c10",
  "salt_hex": "d1b5b40e6e47b3fc0ef5a01dc01c3524804e5f04089a9bb435bf4a433acbe14e",
  "nonce_hex": "3aa8f0e0b4707837e9900327",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000910|2027-01-07T00:00:00Z|c46857418be57cf1f11e5ca2182af92344abf967a29e9ef770a8cb54ffe28c10",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000910 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
