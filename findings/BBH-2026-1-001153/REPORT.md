# [BBH-2026-1-001153] S1 High — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001153` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Tarcoin/tarcoin](https://github.com/Tarcoin/tarcoin) |
| **Pinned Commit** | `c37f9eb31053fe260e47ca627040736b97ec17b9` (`master (v2.0.0 TIP-0003)`) |
| **Embargo Window** | 7 days (Sealed `2026-12-31T03:55:09Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `Tarcoin/tarcoin`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TAR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5699f81589a133d3f57864e4bce194a504c858eb2dc61b90aa55b23440a64d6c` |
| **Plaintext Size** | `2258` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001153",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2258,
  "plaintext_sha256": "5699f81589a133d3f57864e4bce194a504c858eb2dc61b90aa55b23440a64d6c",
  "salt_hex": "16d21a2d0140439c7bd957ac92703408abab83d412a4fe27cf9480515ef0c443",
  "nonce_hex": "2713454d850a7ab3a6e9bfa0",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001153|2027-01-07T00:00:00Z|5699f81589a133d3f57864e4bce194a504c858eb2dc61b90aa55b23440a64d6c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001153 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```
