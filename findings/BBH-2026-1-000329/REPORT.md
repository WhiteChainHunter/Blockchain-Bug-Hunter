# [BBH-2026-1-000329] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000329` |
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
| **Plaintext Commitment (`SHA-256`)** | `1088e209c9466347e98a0a1bdc0d4a5f602c998a2bf4ab919f13bf533ee59e83` |
| **Plaintext Size** | `4119` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000329",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4119,
  "plaintext_sha256": "1088e209c9466347e98a0a1bdc0d4a5f602c998a2bf4ab919f13bf533ee59e83",
  "salt_hex": "40b7732b7440d194174e070a102cc80552960097418bc2365c25ebd00a0f746d",
  "nonce_hex": "a2e726e85100ab9438b7efd0",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000329|2027-01-23T00:00:00Z|1088e209c9466347e98a0a1bdc0d4a5f602c998a2bf4ab919f13bf533ee59e83",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000329 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```
