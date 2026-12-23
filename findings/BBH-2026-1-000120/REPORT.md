# [BBH-2026-1-000120] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000120` |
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
| **Plaintext Commitment (`SHA-256`)** | `13bfae408e127a10ace6614f436f8622b4fe7cfec1aaae65d4aa6164a62d3546` |
| **Plaintext Size** | `3184` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000120",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3184,
  "plaintext_sha256": "13bfae408e127a10ace6614f436f8622b4fe7cfec1aaae65d4aa6164a62d3546",
  "salt_hex": "91f948c82d8d9cad174b5511206e49c3d5be8ba59ad9fe529446a3cfd491221c",
  "nonce_hex": "65ebb536b17eb51ceca2f417",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000120|2026-12-29T08:30:00Z|13bfae408e127a10ace6614f436f8622b4fe7cfec1aaae65d4aa6164a62d3546",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000120 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
