# [BBH-2026-2-000295] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000295` |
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
| **Plaintext Commitment (`SHA-256`)** | `a61cd356e2716152b9d6bac90af33c75727a2a1021b789b14a9e36dd9ddcbcfb` |
| **Plaintext Size** | `2516` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000295",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2516,
  "plaintext_sha256": "a61cd356e2716152b9d6bac90af33c75727a2a1021b789b14a9e36dd9ddcbcfb",
  "salt_hex": "4e738e25ab884daac21aa643e66d7d07f45fe1541e9e290b382fa67109b2bc6d",
  "nonce_hex": "ecc7e63139a0ec3fbb684ffc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000295|2027-01-15T00:00:00Z|a61cd356e2716152b9d6bac90af33c75727a2a1021b789b14a9e36dd9ddcbcfb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000295 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
