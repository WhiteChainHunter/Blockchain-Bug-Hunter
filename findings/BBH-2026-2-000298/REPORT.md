# [BBH-2026-2-000298] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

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
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T09:29:18Z` -> Unlockable `2026-12-29`) |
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
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2252,
  "plaintext_sha256": "7bd5975a0205d2a73797d07653b848547238c28b0f0f76ae8c2aa126774452b1",
  "salt_hex": "73896c01ceeca7417af6279b44a9bc6b9a8d47ca0726905754cac198c549afee",
  "nonce_hex": "97c70d216f690ed11771ec32",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000298|2026-12-29T08:30:00Z|7bd5975a0205d2a73797d07653b848547238c28b0f0f76ae8c2aa126774452b1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000298 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
