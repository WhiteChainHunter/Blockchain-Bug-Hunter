# [BBH-2026-1-000330] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000330` |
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
| **Plaintext Commitment (`SHA-256`)** | `bb98eda895f8b1e1d1ed1b4108b94ff2b4ce2b53ecfeda6fa9fc02fcb8336193` |
| **Plaintext Size** | `4002` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000330",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4002,
  "plaintext_sha256": "bb98eda895f8b1e1d1ed1b4108b94ff2b4ce2b53ecfeda6fa9fc02fcb8336193",
  "salt_hex": "e4f4e33e396723e54d7cbb0caf1802c04302ff35a91ba80888635d23f2707d25",
  "nonce_hex": "50f276620beda98e098c8870",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000330|2027-01-23T00:00:00Z|bb98eda895f8b1e1d1ed1b4108b94ff2b4ce2b53ecfeda6fa9fc02fcb8336193",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000330 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```
