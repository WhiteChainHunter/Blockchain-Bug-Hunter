# [BBH-2026-1-000138] Encrypted Security Advisory (`LTR-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `lataris-network/lataris` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`LTR-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000138` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | L1, L3, L6 |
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
| **Plaintext Commitment (`SHA-256`)** | `8d8d84bf6d259ec290f9233139b44e131fd155ac1a27680baf5775a9edf27be8` |
| **Plaintext Size** | `3300` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000138",
  "key_id": "LTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "99738bd19a9ce6c4d207b86fb0d1332fff31d643b03c31650387ae2400aa515b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3300,
  "plaintext_sha256": "8d8d84bf6d259ec290f9233139b44e131fd155ac1a27680baf5775a9edf27be8",
  "salt_hex": "bdce3b62a329f2dd3df0dddf0b2d6d3c3d3d5223114ee2625dfe41a30d27381f",
  "nonce_hex": "d4d42db7f1c0a27421927668",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000138|2026-12-29T08:30:00Z|8d8d84bf6d259ec290f9233139b44e131fd155ac1a27680baf5775a9edf27be8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `LTR-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000138 --key-hex <256-hex-char-LTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id LTR-2026 --key-hex <256-hex-char-LTR-2026-key> --write
```
