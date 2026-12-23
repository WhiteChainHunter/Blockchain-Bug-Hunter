# [BBH-2026-1-000622] S1 High — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000622` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b6e5ae2c3c17c76ec6d780362e0e48b6248e7038989fe322039845b12fea5cf2` |
| **Plaintext Size** | `2147` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000622",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2147,
  "plaintext_sha256": "b6e5ae2c3c17c76ec6d780362e0e48b6248e7038989fe322039845b12fea5cf2",
  "salt_hex": "3087631643f18688a956bd73ac1760bf509ae997b09147227a20c52edf241c11",
  "nonce_hex": "bcc83dcc98cdbd3b555a527d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000622|2027-06-23T00:00:00Z|b6e5ae2c3c17c76ec6d780362e0e48b6248e7038989fe322039845b12fea5cf2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000622 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
