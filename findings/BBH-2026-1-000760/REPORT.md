# [BBH-2026-1-000760] S1 High — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000760` |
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
| **Plaintext Commitment (`SHA-256`)** | `1efa9b5ec2065861235d514c853ce0f52060d389d92ab9e10d35e1c180e379ea` |
| **Plaintext Size** | `2432` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000760",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2432,
  "plaintext_sha256": "1efa9b5ec2065861235d514c853ce0f52060d389d92ab9e10d35e1c180e379ea",
  "salt_hex": "b387f89be53ff4d645f28c2614ff13cc9aa14a93dc01c96fdd96b14c0767cb5d",
  "nonce_hex": "c1bd37f8ef01888c3b0c8257",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000760|2027-01-07T00:00:00Z|1efa9b5ec2065861235d514c853ce0f52060d389d92ab9e10d35e1c180e379ea",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000760 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
