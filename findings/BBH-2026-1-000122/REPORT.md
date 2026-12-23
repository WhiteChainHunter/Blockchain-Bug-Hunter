# [BBH-2026-1-000122] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000122` |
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
| **Plaintext Commitment (`SHA-256`)** | `9aee3c6c7c86e149929e3eb60f810fa54760b067bcf43358d6093f117d398466` |
| **Plaintext Size** | `3884` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000122",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3884,
  "plaintext_sha256": "9aee3c6c7c86e149929e3eb60f810fa54760b067bcf43358d6093f117d398466",
  "salt_hex": "569b0a4161bc4e4cee08a6c9834d153221383ff1540baf5cccf92ec9d248b9e2",
  "nonce_hex": "d7c73a0561f381ef3cf8af7e",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000122|2026-12-29T08:30:00Z|9aee3c6c7c86e149929e3eb60f810fa54760b067bcf43358d6093f117d398466",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000122 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
