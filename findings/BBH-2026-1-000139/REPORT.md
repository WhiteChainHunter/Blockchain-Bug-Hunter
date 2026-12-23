# [BBH-2026-1-000139] Encrypted Security Advisory (`LTR-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `lataris-network/lataris` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`LTR-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000139` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | Embargoed |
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
| **Plaintext Commitment (`SHA-256`)** | `2d64ffd6048cf23e6d3ece7cadb6ae75c92394d50b6bd71572bf1937fe9df9e7` |
| **Plaintext Size** | `2541` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000139",
  "key_id": "LTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "99738bd19a9ce6c4d207b86fb0d1332fff31d643b03c31650387ae2400aa515b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2541,
  "plaintext_sha256": "2d64ffd6048cf23e6d3ece7cadb6ae75c92394d50b6bd71572bf1937fe9df9e7",
  "salt_hex": "a6f1b1e16586c0608f13c64d1f91a0b76af4b4875d4e21e9de51107c916b7df2",
  "nonce_hex": "f73112af586e65d17b875664",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000139|2026-12-29T08:30:00Z|2d64ffd6048cf23e6d3ece7cadb6ae75c92394d50b6bd71572bf1937fe9df9e7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `LTR-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000139 --key-hex <256-hex-char-LTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id LTR-2026 --key-hex <256-hex-char-LTR-2026-key> --write
```
