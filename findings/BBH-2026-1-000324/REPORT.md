# [BBH-2026-1-000324] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000324` |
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
| **Plaintext Commitment (`SHA-256`)** | `019978f71ce3eb01c6e83e09c39df55db5d67654375a9e9b976a2f07ac2053cb` |
| **Plaintext Size** | `4109` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000324",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4109,
  "plaintext_sha256": "019978f71ce3eb01c6e83e09c39df55db5d67654375a9e9b976a2f07ac2053cb",
  "salt_hex": "4f644ae1ab051bcd681767033d0238dbf6b4f6c2feb247c22b78f7ff80bf5803",
  "nonce_hex": "6196994f6fe0555b96f2ea8c",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000324|2027-01-23T00:00:00Z|019978f71ce3eb01c6e83e09c39df55db5d67654375a9e9b976a2f07ac2053cb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000324 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```
