# [BBH-2026-2-001117] S2 Medium — Sealed (`QUAI-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `dominant-strategies/go-quai` (`main (Soap / PoEM)`, commit `6561a9f89a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001117` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [dominant-strategies/go-quai](https://github.com/dominant-strategies/go-quai) |
| **Pinned Commit** | `6561a9f89a027fb5b76fbe75ecf48ffe93c8370d` (`main (Soap / PoEM)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:19Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QUAI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3890939f7e191647d08750e54f0871e6ce1c6859c3bd0a83e883991fc5796492` |
| **Plaintext Size** | `2402` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001117",
  "key_id": "QUAI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:19Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2402,
  "plaintext_sha256": "3890939f7e191647d08750e54f0871e6ce1c6859c3bd0a83e883991fc5796492",
  "salt_hex": "1420c81b031e8b71e469a6bbbf967f66adcab5af46aaac6b04de8015fed987f0",
  "nonce_hex": "96d93df926e451ace4fc11d9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001117|2027-01-25T00:00:00Z|3890939f7e191647d08750e54f0871e6ce1c6859c3bd0a83e883991fc5796492",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001117 --key-hex <256-hex-char-QUAI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUAI-2026 --key-hex <256-hex-char-QUAI-2026-key> --write
```
