# [BBH-2026-1-000137] Encrypted Security Advisory (`LTR-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `lataris-network/lataris` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`LTR-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000137` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | L1, L3, L7 |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T08:11:16Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-45vf-gg5j-q7pq`](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `LTR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `99738bd19a9ce6c4d207b86fb0d1332fff31d643b03c31650387ae2400aa515b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f2ea579ef14485feac03d84e4c0bf88a509a3590e0861923b60dedef8c87a174` |
| **Plaintext Size** | `3072` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000137",
  "key_id": "LTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "99738bd19a9ce6c4d207b86fb0d1332fff31d643b03c31650387ae2400aa515b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3072,
  "plaintext_sha256": "f2ea579ef14485feac03d84e4c0bf88a509a3590e0861923b60dedef8c87a174",
  "salt_hex": "a15057e7825efc226a178dafc9d96ee5526dffd99dbdbd0a538fb3e56f758693",
  "nonce_hex": "741a9bc931b1cc1e59bcddb0",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000137|2026-12-29T08:30:00Z|f2ea579ef14485feac03d84e4c0bf88a509a3590e0861923b60dedef8c87a174",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `LTR-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000137 --key-hex <256-hex-char-LTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id LTR-2026 --key-hex <256-hex-char-LTR-2026-key> --write
```
