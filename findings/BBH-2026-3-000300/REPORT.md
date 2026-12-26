# [BBH-2026-3-000300] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S3 (Low)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000300` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `fceb401fc18adcd657c1457f022f3f97e0a9ba19096044bd979f854ad562e49a` |
| **Plaintext Size** | `1808` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000300",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 1808,
  "plaintext_sha256": "fceb401fc18adcd657c1457f022f3f97e0a9ba19096044bd979f854ad562e49a",
  "salt_hex": "97c38ce3830893da710cc0bb79a95df08fcf6e0690c68e4f546f5233f95176c9",
  "nonce_hex": "cfb0d0d6da5db93bd1670c1f",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000300|2027-01-15T00:00:00Z|fceb401fc18adcd657c1457f022f3f97e0a9ba19096044bd979f854ad562e49a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000300 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
