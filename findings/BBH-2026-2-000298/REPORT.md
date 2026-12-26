# [BBH-2026-2-000298] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000298` |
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
| **Plaintext Commitment (`SHA-256`)** | `7bd5975a0205d2a73797d07653b848547238c28b0f0f76ae8c2aa126774452b1` |
| **Plaintext Size** | `2252` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000298",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2252,
  "plaintext_sha256": "7bd5975a0205d2a73797d07653b848547238c28b0f0f76ae8c2aa126774452b1",
  "salt_hex": "b442c3edad2381f403fd51feb07d413e85180448df7b798dccac45a41a146f07",
  "nonce_hex": "a9aa422ede20c8ef7baf1f39",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000298|2027-01-15T00:00:00Z|7bd5975a0205d2a73797d07653b848547238c28b0f0f76ae8c2aa126774452b1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000298 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
