# [BBH-2026-0-000136] Encrypted Security Advisory (`LTR-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `lataris-network/lataris` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`LTR-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000136` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T08:11:16Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-jm6c-6vgj-2ff4`](https://github.com/lataris-network/lataris/security/advisories/GHSA-jm6c-6vgj-2ff4) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `LTR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `99738bd19a9ce6c4d207b86fb0d1332fff31d643b03c31650387ae2400aa515b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ab0101b6e65f5c2660717847dad8a1dcb160cf88116dee982749a9b3440ae6ab` |
| **Plaintext Size** | `3119` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000136",
  "key_id": "LTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "99738bd19a9ce6c4d207b86fb0d1332fff31d643b03c31650387ae2400aa515b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3119,
  "plaintext_sha256": "ab0101b6e65f5c2660717847dad8a1dcb160cf88116dee982749a9b3440ae6ab",
  "salt_hex": "d5a8081d39145fe62119ec8536919f2d84d9a7c4c15efc1075fe05211a36e762",
  "nonce_hex": "d26dc9026e73fa62d35595c8",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000136|2026-12-29T08:30:00Z|ab0101b6e65f5c2660717847dad8a1dcb160cf88116dee982749a9b3440ae6ab",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `LTR-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000136 --key-hex <256-hex-char-LTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id LTR-2026 --key-hex <256-hex-char-LTR-2026-key> --write
```
