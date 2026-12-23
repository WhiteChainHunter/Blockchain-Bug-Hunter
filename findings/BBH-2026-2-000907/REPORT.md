# [BBH-2026-2-000907] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000907` |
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
| **Plaintext Commitment (`SHA-256`)** | `b2fc59a8671e8346ea560a0a9cab4bb49e3f886f5683d89ceaf5ffba48edc345` |
| **Plaintext Size** | `2921` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000907",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2921,
  "plaintext_sha256": "b2fc59a8671e8346ea560a0a9cab4bb49e3f886f5683d89ceaf5ffba48edc345",
  "salt_hex": "8ab2cafc966068383b8a95ba39943e863ab096b32fe7ba71fe168fd1313e0544",
  "nonce_hex": "87ccca7a09b459ec59be6f76",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000907|2027-01-07T00:00:00Z|b2fc59a8671e8346ea560a0a9cab4bb49e3f886f5683d89ceaf5ffba48edc345",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000907 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
