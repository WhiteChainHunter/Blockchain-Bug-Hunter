# [BBH-2026-4-000302] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S4 (Info)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000302` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | No |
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
| **Plaintext Commitment (`SHA-256`)** | `85463d8780d90853b457fe93fab4bd8f9764c443714a4203c5091b1e1585f9d2` |
| **Plaintext Size** | `2868` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000302",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2868,
  "plaintext_sha256": "85463d8780d90853b457fe93fab4bd8f9764c443714a4203c5091b1e1585f9d2",
  "salt_hex": "211506d4c9926db606e4fbaaa73cd65301fbdab62ddb6b72212a127d0ebd87ca",
  "nonce_hex": "eefd9371773dd27d2291e690",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000302|2027-01-15T00:00:00Z|85463d8780d90853b457fe93fab4bd8f9764c443714a4203c5091b1e1585f9d2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000302 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```
