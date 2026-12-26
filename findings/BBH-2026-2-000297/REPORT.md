# [BBH-2026-2-000297] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000297` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **24 days (extended)** (Sealed `2026-12-26T14:24:56Z` -> Unlockable `2027-01-15`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-f3j2-653p-mx4w`](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `PRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ffad7b39a28e74281ad8625f36153fbdeb8cb6aa9e4a43d44c23ce230729f357` |
| **Plaintext Size** | `2078` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000297",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2078,
  "plaintext_sha256": "ffad7b39a28e74281ad8625f36153fbdeb8cb6aa9e4a43d44c23ce230729f357",
  "salt_hex": "3d8d4c542df077ad1631e624d4879b8bc51a8419c05df6a403dd972accc5f847",
  "nonce_hex": "29b7f196dc6c8b4081b5b418",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000297|2027-01-15T00:00:00Z|ffad7b39a28e74281ad8625f36153fbdeb8cb6aa9e4a43d44c23ce230729f357",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000297 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
