# [BBH-2026-0-000318] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S0 (Critical)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000318` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | L1, L5, L6 |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)) |
| **Disclosure Window** | 31-day coordinated embargo (Sealed `2026-12-23T06:59:38Z` -> Scheduled Unlock `2027-01-23`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ERG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0399e2df351d124677f935b9cbcf74fe4f4ab069d81edb702dfe4ab4faafc384` |
| **Plaintext Size** | `5959` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000318",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5959,
  "plaintext_sha256": "0399e2df351d124677f935b9cbcf74fe4f4ab069d81edb702dfe4ab4faafc384",
  "salt_hex": "2190ef0a6eba07e86265122e01b11e5ca9986dd46284fe9520230f4e6e9763d4",
  "nonce_hex": "e207a3ed0d87be484386e1b9",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000318|2027-01-23T00:00:00Z|0399e2df351d124677f935b9cbcf74fe4f4ab069d81edb702dfe4ab4faafc384",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000318 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```
