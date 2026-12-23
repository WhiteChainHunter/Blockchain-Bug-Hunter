# [BBH-2026-2-000597] S2 Medium — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000597` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [sei-protocol/sei-chain](https://github.com/sei-protocol/sei-chain) |
| **Pinned Commit** | `ffdd5766e480d13aaf436ea5353cd756c8dec49a` (`v6.8.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SEI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `043e0b486e2668a14f46591b042433efcf764fef918aa2be1e7dcdbebee053fd` |
| **Plaintext Size** | `3994` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000597",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3994,
  "plaintext_sha256": "043e0b486e2668a14f46591b042433efcf764fef918aa2be1e7dcdbebee053fd",
  "salt_hex": "e8e8a9bb8cf739372268346a9405ab3588037af1a5b78b539060f4e67e972b13",
  "nonce_hex": "390f17efde4f30e40c2e9211",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000597|2027-06-23T00:00:00Z|043e0b486e2668a14f46591b042433efcf764fef918aa2be1e7dcdbebee053fd",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000597 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
