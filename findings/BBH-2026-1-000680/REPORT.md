# [BBH-2026-1-000680] S1 High — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000680` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) |
| **Pinned Commit** | `6333e04110ea2b53eb13736abc62d1f9803aaacc` (`v5.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4g8c-5prg-m8qg](https://github.com/aleo-labs-protocol/snarkOS/security/advisories/GHSA-4g8c-5prg-m8qg)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALEO-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `97999ef9998fc1554a97449225522d8301868945768ec4b7be95b1a961163dc4` |
| **Plaintext Size** | `4805` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000680",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4805,
  "plaintext_sha256": "97999ef9998fc1554a97449225522d8301868945768ec4b7be95b1a961163dc4",
  "salt_hex": "23a967fe7407cc03220b7c5d816386c6245dffd1bd884fcb448529446ddeff19",
  "nonce_hex": "55aec34912b81261d25a0c17",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000680|2027-06-23T00:00:00Z|97999ef9998fc1554a97449225522d8301868945768ec4b7be95b1a961163dc4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000680 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
