# [BBH-2026-0-000316] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S0 (Critical)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000316` |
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
| **Plaintext Commitment (`SHA-256`)** | `861acf738dd46f15eab5afa18560fedeb2f4ef733db1ab522f869fbb6f0b98de` |
| **Plaintext Size** | `6388` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000316",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 6388,
  "plaintext_sha256": "861acf738dd46f15eab5afa18560fedeb2f4ef733db1ab522f869fbb6f0b98de",
  "salt_hex": "d4cd0e3e5915ceb915269262cb0f0f3e470bc9ff3d0fbd348cc3346605cc93fe",
  "nonce_hex": "a2f7b82659d829689163055a",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000316|2027-01-23T00:00:00Z|861acf738dd46f15eab5afa18560fedeb2f4ef733db1ab522f869fbb6f0b98de",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000316 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```
