# [BBH-2026-2-000771] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000771` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BNT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `a5a199e0cb793386ce58b809f0a4567aff8c31cc7e5672e4666c6e56ae44566f` |
| **Plaintext Size** | `1825` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000771",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1825,
  "plaintext_sha256": "a5a199e0cb793386ce58b809f0a4567aff8c31cc7e5672e4666c6e56ae44566f",
  "salt_hex": "dc4b780b01841a044d723528d9d95210499400e84eaaa875ac48f582b1073a3b",
  "nonce_hex": "5f0e1edc8f4c2cdf2ffe38a2",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000771|2027-01-07T00:00:00Z|a5a199e0cb793386ce58b809f0a4567aff8c31cc7e5672e4666c6e56ae44566f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000771 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
