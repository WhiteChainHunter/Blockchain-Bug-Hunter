# [BBH-2026-2-000909] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000909` |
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
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3294,
  "plaintext_sha256": "09352525a6b75884a9e8a7666846128392aa35b479a03e0bf3447beb3ce1596b",
  "salt_hex": "c5dafa7db76b9f1267a77f382b0a5ca7a84924ec3b4efad0a9e80d85e83c5293",
  "nonce_hex": "4827220f3b79e1b22ea67c5b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000909|2027-01-07T00:00:00Z|09352525a6b75884a9e8a7666846128392aa35b479a03e0bf3447beb3ce1596b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000909 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
