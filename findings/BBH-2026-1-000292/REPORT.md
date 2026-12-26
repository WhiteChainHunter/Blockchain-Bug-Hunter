# [BBH-2026-1-000292] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000292` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **24 days (extended)** (Sealed `2026-12-26T14:24:56Z` -> Unlockable `2027-01-15`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-6rv8-mfpm-xgvw`](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-6rv8-mfpm-xgvw) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `PRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d47edda2686c2629cb1b141d20ac5f7996ecba1669ee6391af66b56865a1d788` |
| **Plaintext Size** | `2998` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000292",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2998,
  "plaintext_sha256": "d47edda2686c2629cb1b141d20ac5f7996ecba1669ee6391af66b56865a1d788",
  "salt_hex": "6d73053c7d785e83a379d8c4aee7088d9d6ba38170cdce1bb5e84ff7ff633f95",
  "nonce_hex": "1e4385ce037ca370efdd7155",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000292|2027-01-15T00:00:00Z|d47edda2686c2629cb1b141d20ac5f7996ecba1669ee6391af66b56865a1d788",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000292 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
