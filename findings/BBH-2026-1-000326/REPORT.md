# [BBH-2026-1-000326] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000326` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | L2, L7, L8 |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)) |
| **Disclosure Window** | 31-day coordinated embargo (Sealed `2026-12-23T06:59:38Z` -> Scheduled Unlock `2027-01-23`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ERG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `6dd0aa3297d48aa4722ac7bfa9d8af11889bb6b0a9391a1d1f7ae33adbde53fe` |
| **Plaintext Size** | `4655` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000326",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4655,
  "plaintext_sha256": "6dd0aa3297d48aa4722ac7bfa9d8af11889bb6b0a9391a1d1f7ae33adbde53fe",
  "salt_hex": "8d07b5c65e2502d6272e3e5004e0c1930f43132692d37c79b5b0114c4dc32e07",
  "nonce_hex": "324dd8ce0fe09c7a448490b7",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000326|2027-01-23T00:00:00Z|6dd0aa3297d48aa4722ac7bfa9d8af11889bb6b0a9391a1d1f7ae33adbde53fe",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000326 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```
