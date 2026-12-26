# [BBH-2026-1-000294] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000294` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **24 days (extended)** (Sealed `2026-12-26T14:24:56Z` -> Unlockable `2027-01-15`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-wqv9-xq2v-333f`](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-wqv9-xq2v-333f) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `PRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `974e2b9691d5dcf175b97461c147a5bcabda7bf0e0a2766a3785cf3c72a410b2` |
| **Plaintext Size** | `2655` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000294",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2655,
  "plaintext_sha256": "974e2b9691d5dcf175b97461c147a5bcabda7bf0e0a2766a3785cf3c72a410b2",
  "salt_hex": "f48e90bab1d46825236297cd1c2c64c2c692c10a6e6c7dac338492e18da4fcc1",
  "nonce_hex": "1138005f04711679539fd3ec",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000294|2027-01-15T00:00:00Z|974e2b9691d5dcf175b97461c147a5bcabda7bf0e0a2766a3785cf3c72a410b2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000294 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
