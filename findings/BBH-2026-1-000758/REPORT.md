# [BBH-2026-1-000758] S1 High — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000758` |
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
| **Plaintext Commitment (`SHA-256`)** | `b1d558401023df4b76f079de5e18b5b2c02b5deb3fd1aeac94127bbc50775111` |
| **Plaintext Size** | `2269` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000758",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2269,
  "plaintext_sha256": "b1d558401023df4b76f079de5e18b5b2c02b5deb3fd1aeac94127bbc50775111",
  "salt_hex": "0226a2d7838ca1bf2c4e286f0cc4002085cf25d2d5a872ead2ed8e8b4013b4fe",
  "nonce_hex": "8280518fcda9133a64d37652",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000758|2027-01-07T00:00:00Z|b1d558401023df4b76f079de5e18b5b2c02b5deb3fd1aeac94127bbc50775111",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000758 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
