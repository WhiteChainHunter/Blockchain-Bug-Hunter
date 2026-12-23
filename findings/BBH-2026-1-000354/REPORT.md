# [BBH-2026-1-000354] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000354` |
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
| **Plaintext Commitment (`SHA-256`)** | `83a337cc0e10dc48ce265caa297e66efa69ec86874e8b90a300275b994b72af8` |
| **Plaintext Size** | `1684` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000354",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1684,
  "plaintext_sha256": "83a337cc0e10dc48ce265caa297e66efa69ec86874e8b90a300275b994b72af8",
  "salt_hex": "db6a987abaa221f140d6cb0663e36ba04062608c813e3f2efba0dd6723913c78",
  "nonce_hex": "956951e617c1f66e18254952",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000354|2027-06-23T00:00:00Z|83a337cc0e10dc48ce265caa297e66efa69ec86874e8b90a300275b994b72af8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000354 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
