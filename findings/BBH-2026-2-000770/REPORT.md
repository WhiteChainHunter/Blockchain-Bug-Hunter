# [BBH-2026-2-000770] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000770` |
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
| **Plaintext Commitment (`SHA-256`)** | `22841721d612e91278aaa172f09a37c805ec8de31ac582ac34b7dd8321eee0f5` |
| **Plaintext Size** | `1679` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000770",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1679,
  "plaintext_sha256": "22841721d612e91278aaa172f09a37c805ec8de31ac582ac34b7dd8321eee0f5",
  "salt_hex": "bc5a64cbc347d8fcdce2e86b1f64d11f75fe934248791cdd3416417e562fa77c",
  "nonce_hex": "aeb88751ec891d367e1148df",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000770|2027-01-07T00:00:00Z|22841721d612e91278aaa172f09a37c805ec8de31ac582ac34b7dd8321eee0f5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000770 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
