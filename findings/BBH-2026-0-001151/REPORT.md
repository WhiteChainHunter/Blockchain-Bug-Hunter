# [BBH-2026-0-001151] S0 Critical — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001151` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `8019347aa2434ff25cdef30b74c2f04605f4908d948e8f18792efe97bfdd858c` |
| **Plaintext Size** | `3416` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001151",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3416,
  "plaintext_sha256": "8019347aa2434ff25cdef30b74c2f04605f4908d948e8f18792efe97bfdd858c",
  "salt_hex": "c20dc2083066d45dddf4db0a11cb5fb90d1600eaa14a0376a7f5728d47fce86e",
  "nonce_hex": "67f14d702295fbfffd7fc67c",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001151|2027-01-07T00:00:00Z|8019347aa2434ff25cdef30b74c2f04605f4908d948e8f18792efe97bfdd858c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001151 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```
