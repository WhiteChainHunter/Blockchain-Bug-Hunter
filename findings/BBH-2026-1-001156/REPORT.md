# [BBH-2026-1-001156] S1 High — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001156` |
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
| **Plaintext Commitment (`SHA-256`)** | `cf588f84ae72e3385accb8cc33dbb76d18cc9751f2ecf0486d88c22146319d44` |
| **Plaintext Size** | `2921` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001156",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2921,
  "plaintext_sha256": "cf588f84ae72e3385accb8cc33dbb76d18cc9751f2ecf0486d88c22146319d44",
  "salt_hex": "33e1131fc35a57fa1253eb86508af7e345d7c05d477224befc2ace00e42075a1",
  "nonce_hex": "1b877178a34cded9611c496e",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001156|2027-01-07T00:00:00Z|cf588f84ae72e3385accb8cc33dbb76d18cc9751f2ecf0486d88c22146319d44",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001156 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```
