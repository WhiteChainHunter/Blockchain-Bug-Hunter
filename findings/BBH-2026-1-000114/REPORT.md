# [BBH-2026-1-000114] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000114` |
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
| **Plaintext Commitment (`SHA-256`)** | `45e7c45f96f5d79a1eda226d0de271f2d115142e9546070372de61851b4ac7c8` |
| **Plaintext Size** | `2935` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000114",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2935,
  "plaintext_sha256": "45e7c45f96f5d79a1eda226d0de271f2d115142e9546070372de61851b4ac7c8",
  "salt_hex": "ec465c6a5f269e9f79033843aa9c7907a7adf4eed22977905f8420af9aab4ec9",
  "nonce_hex": "2a1cc0c8d526d5e726fb4ea5",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000114|2026-12-29T08:30:00Z|45e7c45f96f5d79a1eda226d0de271f2d115142e9546070372de61851b4ac7c8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000114 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
