# [BBH-2026-1-000119] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000119` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T08:11:16Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-8j87-f6w2-jc3g`](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `XEL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b9e930b0d5e53c9a7daeea02c8f87a10ce181781e8e924d4a40bd9bfa7c270a3` |
| **Plaintext Size** | `2600` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000119",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2600,
  "plaintext_sha256": "b9e930b0d5e53c9a7daeea02c8f87a10ce181781e8e924d4a40bd9bfa7c270a3",
  "salt_hex": "5e2834224d7403b6245189cbc1adeda54727e6b492c31acb37fd81127fec872c",
  "nonce_hex": "778f675abcb4fdbf4ef09cac",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000119|2026-12-29T08:30:00Z|b9e930b0d5e53c9a7daeea02c8f87a10ce181781e8e924d4a40bd9bfa7c270a3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000119 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
