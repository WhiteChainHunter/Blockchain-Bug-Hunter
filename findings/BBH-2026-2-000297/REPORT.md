# [BBH-2026-2-000297] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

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
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T09:29:18Z` -> Unlockable `2026-12-29`) |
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
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2078,
  "plaintext_sha256": "ffad7b39a28e74281ad8625f36153fbdeb8cb6aa9e4a43d44c23ce230729f357",
  "salt_hex": "3a218d9b8a381c48bd642a6bf0be790819572140f69a399bbf3e8b686dd1e9cd",
  "nonce_hex": "714bec3bcaa3597fbe5bd00f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000297|2026-12-29T08:30:00Z|ffad7b39a28e74281ad8625f36153fbdeb8cb6aa9e4a43d44c23ce230729f357",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000297 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
