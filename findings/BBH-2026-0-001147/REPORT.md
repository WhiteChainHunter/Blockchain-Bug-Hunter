# [BBH-2026-0-001147] S0 Critical — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001147` |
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
| **Plaintext Commitment (`SHA-256`)** | `00fa557e52a29707cedfc466d10f8c126f7d145e4efc31941f368ef6f57b2892` |
| **Plaintext Size** | `3044` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001147",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3044,
  "plaintext_sha256": "00fa557e52a29707cedfc466d10f8c126f7d145e4efc31941f368ef6f57b2892",
  "salt_hex": "9626a4aea40b3eb6040de91b46d324a0a7d3238a73e049268fd3b4e1497c7ad2",
  "nonce_hex": "a4eb66ecf96df3ccac555bf5",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001147|2027-01-07T00:00:00Z|00fa557e52a29707cedfc466d10f8c126f7d145e4efc31941f368ef6f57b2892",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001147 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```
