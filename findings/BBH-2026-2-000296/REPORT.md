# [BBH-2026-2-000296] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000296` |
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
| **Plaintext Commitment (`SHA-256`)** | `00dd314be4dd8d765377997e931470999e800e13f153a23a35bf38354021d62b` |
| **Plaintext Size** | `2236` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000296",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2236,
  "plaintext_sha256": "00dd314be4dd8d765377997e931470999e800e13f153a23a35bf38354021d62b",
  "salt_hex": "e3b93829e989556a3d0eca48f2b4bf8ef6bca7152696a44b3c12a4bf0eb98ee0",
  "nonce_hex": "1fa86048a0766dd8294e3cbc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000296|2026-12-29T08:30:00Z|00dd314be4dd8d765377997e931470999e800e13f153a23a35bf38354021d62b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000296 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
