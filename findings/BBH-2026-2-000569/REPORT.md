# [BBH-2026-2-000569] S2 Medium — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000569` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `111e98aa02b3328aa741310cd0e1c13be4061c011a112d915f92e73efc4bd349` |
| **Plaintext Size** | `1716` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000569",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1716,
  "plaintext_sha256": "111e98aa02b3328aa741310cd0e1c13be4061c011a112d915f92e73efc4bd349",
  "salt_hex": "32a8fe9a55c9c827016b21cdab4db1441e39d4282b4275f18c6bf6bfded71832",
  "nonce_hex": "4450abae0d0bfc6ef78873ad",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000569|2027-06-23T00:00:00Z|111e98aa02b3328aa741310cd0e1c13be4061c011a112d915f92e73efc4bd349",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000569 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
