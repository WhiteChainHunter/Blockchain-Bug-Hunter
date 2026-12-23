# [BBH-2026-1-000904] S1 High — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000904` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `e687988db325fff2794e892cebb6fad370e26a3a4074ff2a80fe7305490d6fd9` |
| **Plaintext Size** | `3551` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000904",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3551,
  "plaintext_sha256": "e687988db325fff2794e892cebb6fad370e26a3a4074ff2a80fe7305490d6fd9",
  "salt_hex": "f3eaf324e8bc0386d98f5e709e0e86f4e128183d07597fbe74034307b9e58a4f",
  "nonce_hex": "700b817c2740c3aedd49662d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000904|2027-01-07T00:00:00Z|e687988db325fff2794e892cebb6fad370e26a3a4074ff2a80fe7305490d6fd9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000904 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
