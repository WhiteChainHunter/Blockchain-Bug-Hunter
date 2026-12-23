# [BBH-2026-1-000293] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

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
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T09:29:18Z` -> Unlockable `2026-12-29`) |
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
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3047,
  "plaintext_sha256": "5caffbb6571a949a79d7b501f565515559c08c9fec1f48f8ca3ac417c31284e2",
  "salt_hex": "a9593482a53e327fac752f0973936210c3a5a4a6c99193fd7c4953363bbf9436",
  "nonce_hex": "169a4bc2a4a3fd61b1167683",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000293|2026-12-29T08:30:00Z|5caffbb6571a949a79d7b501f565515559c08c9fec1f48f8ca3ac417c31284e2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000293 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
