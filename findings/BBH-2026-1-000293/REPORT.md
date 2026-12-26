# [BBH-2026-1-000293] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000293` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **24 days (extended)** (Sealed `2026-12-26T14:24:56Z` -> Unlockable `2027-01-15`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-frc2-m4hq-3vq5`](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-frc2-m4hq-3vq5) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `PRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5caffbb6571a949a79d7b501f565515559c08c9fec1f48f8ca3ac417c31284e2` |
| **Plaintext Size** | `3047` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000293",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3047,
  "plaintext_sha256": "5caffbb6571a949a79d7b501f565515559c08c9fec1f48f8ca3ac417c31284e2",
  "salt_hex": "e77fe9ae625c58d419817f3efb6e34862c1fd89340559dfc1a4a162a441baa8d",
  "nonce_hex": "972e77f678f7d53926a307f0",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000293|2027-01-15T00:00:00Z|5caffbb6571a949a79d7b501f565515559c08c9fec1f48f8ca3ac417c31284e2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000293 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
