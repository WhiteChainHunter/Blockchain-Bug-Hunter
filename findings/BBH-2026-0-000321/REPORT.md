# [BBH-2026-0-000321] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S0 (Critical)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000321` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `fc56ae0e51d468df703643ee446c7c8613f24bf3dd61920f9da21b2625cb25f7` |
| **Plaintext Size** | `3525` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000321",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3525,
  "plaintext_sha256": "fc56ae0e51d468df703643ee446c7c8613f24bf3dd61920f9da21b2625cb25f7",
  "salt_hex": "d3f8fa0851683b2701a0ada626d2c2e735ac270428a491d290736ecff8bee459",
  "nonce_hex": "d783b0c0cb843b09dce3f406",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000321|2027-01-23T00:00:00Z|fc56ae0e51d468df703643ee446c7c8613f24bf3dd61920f9da21b2625cb25f7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000321 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```
