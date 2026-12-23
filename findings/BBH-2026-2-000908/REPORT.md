# [BBH-2026-2-000908] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000908` |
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
| **Plaintext Commitment (`SHA-256`)** | `b13b05144e1810b3fc12b63cac0b5b00b81730f45c974e1defa54a303fefc8b3` |
| **Plaintext Size** | `2506` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000908",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2506,
  "plaintext_sha256": "b13b05144e1810b3fc12b63cac0b5b00b81730f45c974e1defa54a303fefc8b3",
  "salt_hex": "fea52fffd8bc785b640f84a83c734aa2372195282e25df1606e1411ee026c6ff",
  "nonce_hex": "bd11815b4936a63fa9749857",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000908|2027-01-07T00:00:00Z|b13b05144e1810b3fc12b63cac0b5b00b81730f45c974e1defa54a303fefc8b3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000908 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
