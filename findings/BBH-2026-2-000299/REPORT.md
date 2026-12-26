# [BBH-2026-2-000299] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000299` |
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
| **Plaintext Commitment (`SHA-256`)** | `fa33fcc1c741b20ac10c79075a39e404fade7a70718a7b3d952a44f80df1ef58` |
| **Plaintext Size** | `2042` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000299",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2042,
  "plaintext_sha256": "fa33fcc1c741b20ac10c79075a39e404fade7a70718a7b3d952a44f80df1ef58",
  "salt_hex": "359e6111cd9cbdf1695bda318ff2116f1711d22fe2dda4446f377eebaecbb125",
  "nonce_hex": "5bf7df8d34b343b3f73398c5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000299|2027-01-15T00:00:00Z|fa33fcc1c741b20ac10c79075a39e404fade7a70718a7b3d952a44f80df1ef58",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000299 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
