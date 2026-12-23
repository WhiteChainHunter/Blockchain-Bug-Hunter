# [BBH-2026-1-000764] S1 High — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000764` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `213d5d15f7729771d844f508c05ad874e7e56b99cd5a32151e8a3afa348abca3` |
| **Plaintext Size** | `2171` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000764",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2171,
  "plaintext_sha256": "213d5d15f7729771d844f508c05ad874e7e56b99cd5a32151e8a3afa348abca3",
  "salt_hex": "f03beadad8c9344d2da82abf97ac00c94ee56ef645f5a341d01551129aa422ab",
  "nonce_hex": "7038a03d0f1ec41348804366",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000764|2027-01-07T00:00:00Z|213d5d15f7729771d844f508c05ad874e7e56b99cd5a32151e8a3afa348abca3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000764 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
