# [BBH-2026-2-000715] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000715` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Quantova/Quantova-Chain](https://github.com/Quantova/Quantova-Chain) |
| **Pinned Commit** | `8e5c22896c90fe58e12c34c9a389a3402f2ef4a1` (`v0.18.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-qvhr-65c4-qgfc](https://github.com/Quantova/Quantova-Chain/security/advisories/GHSA-qvhr-65c4-qgfc)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTV-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `9a746189da3667cb884bcff8657d71726f6c1f548f43cac5760f2fb582db088e` |
| **Plaintext Size** | `2025` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000715",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2025,
  "plaintext_sha256": "9a746189da3667cb884bcff8657d71726f6c1f548f43cac5760f2fb582db088e",
  "salt_hex": "b41f9469b5d76ab6f9d69714f86312082bd6e0dd31cff319fd98795586139385",
  "nonce_hex": "7c71a505155a0ec6b17de1ed",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000715|2027-06-23T00:00:00Z|9a746189da3667cb884bcff8657d71726f6c1f548f43cac5760f2fb582db088e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000715 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
