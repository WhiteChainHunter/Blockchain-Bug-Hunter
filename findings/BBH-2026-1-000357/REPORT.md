# [BBH-2026-1-000357] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000357` |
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
| **Plaintext Commitment (`SHA-256`)** | `271b7500671c37a8598276d6e1281bbad6d3630fcc014d8e617c4e10bdc95fee` |
| **Plaintext Size** | `1569` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000357",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1569,
  "plaintext_sha256": "271b7500671c37a8598276d6e1281bbad6d3630fcc014d8e617c4e10bdc95fee",
  "salt_hex": "5d61408c238770d74d4a5d45fd6651a7fb34f29ca8652c5c1db1a6575dcacd46",
  "nonce_hex": "62d4661a3c7c0de2c9b9f071",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000357|2027-06-23T00:00:00Z|271b7500671c37a8598276d6e1281bbad6d3630fcc014d8e617c4e10bdc95fee",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000357 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
