# [BBH-2026-0-000111] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000111` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T08:11:16Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-6wwm-369v-cc2r`](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `XEL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `7d018ae19c371901a5f335055f6b327bf9ea8ee206fdee574a66e1d384d20e23` |
| **Plaintext Size** | `2996` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000111",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2996,
  "plaintext_sha256": "7d018ae19c371901a5f335055f6b327bf9ea8ee206fdee574a66e1d384d20e23",
  "salt_hex": "7f08f0dc0f9fbd568b369fe80aecb5879e53fc7372c42361dd0af5b474f518fb",
  "nonce_hex": "97c9c7a386e5057eb5b7e2e9",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000111|2026-12-29T08:30:00Z|7d018ae19c371901a5f335055f6b327bf9ea8ee206fdee574a66e1d384d20e23",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000111 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
