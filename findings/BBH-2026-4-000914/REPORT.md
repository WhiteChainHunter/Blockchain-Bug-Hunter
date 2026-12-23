# [BBH-2026-4-000914] S4 Info — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000914` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `68b75ec4d7b3d38a617587910c5ab9d800f94f987a175f41a446383fa5210f7d` |
| **Plaintext Size** | `1754` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000914",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1754,
  "plaintext_sha256": "68b75ec4d7b3d38a617587910c5ab9d800f94f987a175f41a446383fa5210f7d",
  "salt_hex": "615e5c40bb2a96676011b616e5724fcee9fd7db78666fe3989f8166aab71cbed",
  "nonce_hex": "aeb42dd0ebe1aa752565bf2a",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000914|2027-01-07T00:00:00Z|68b75ec4d7b3d38a617587910c5ab9d800f94f987a175f41a446383fa5210f7d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000914 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
