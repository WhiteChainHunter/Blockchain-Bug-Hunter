# [BBH-2026-1-000322] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000322` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | Embargoed |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)) |
| **Disclosure Window** | 31-day coordinated embargo (Sealed `2026-12-23T06:59:38Z` -> Scheduled Unlock `2027-01-23`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ERG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e8876258d64d1bb4a731c05a7dc4361ed7bb019e5bcc4f5ed932a570a5796d0f` |
| **Plaintext Size** | `4780` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000322",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4780,
  "plaintext_sha256": "e8876258d64d1bb4a731c05a7dc4361ed7bb019e5bcc4f5ed932a570a5796d0f",
  "salt_hex": "ecddb82c61437ea95543c278a8aa253f11f195d9be29aefae6b09a7ac5c3ba46",
  "nonce_hex": "3c939b3af7dd49e7f6f979c5",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000322|2027-01-23T00:00:00Z|e8876258d64d1bb4a731c05a7dc4361ed7bb019e5bcc4f5ed932a570a5796d0f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000322 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```
