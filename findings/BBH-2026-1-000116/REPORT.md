# [BBH-2026-1-000116] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000116` |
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
| **Plaintext Commitment (`SHA-256`)** | `4c6b1a07d0e8bce0d012c3a555a77d8bcc8f3bd82287050f67aa2d08a8e0b15c` |
| **Plaintext Size** | `2527` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000116",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2527,
  "plaintext_sha256": "4c6b1a07d0e8bce0d012c3a555a77d8bcc8f3bd82287050f67aa2d08a8e0b15c",
  "salt_hex": "df821598ff8807c81b7db83fa6b51ebff82b49363dafd30f0ddd3367f5ddeb99",
  "nonce_hex": "d1a999a094ff54ed3385fce9",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000116|2026-12-29T08:30:00Z|4c6b1a07d0e8bce0d012c3a555a77d8bcc8f3bd82287050f67aa2d08a8e0b15c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000116 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
