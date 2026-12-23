# [BBH-2026-1-000356] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000356` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b593585de48ba4949b1fe0d39ed28ba07744b007d6b29c77fd95e0768e94fa62` |
| **Plaintext Size** | `1528` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000356",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1528,
  "plaintext_sha256": "b593585de48ba4949b1fe0d39ed28ba07744b007d6b29c77fd95e0768e94fa62",
  "salt_hex": "f604e009c9cb66b8b754b97af59f14b337fe247f5cf9013d63ebeaad7adb1c90",
  "nonce_hex": "0fbd3b3d8abe77e2c16d3363",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000356|2027-06-23T00:00:00Z|b593585de48ba4949b1fe0d39ed28ba07744b007d6b29c77fd95e0768e94fa62",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000356 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
