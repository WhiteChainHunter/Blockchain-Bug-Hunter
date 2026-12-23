# [BBH-2026-0-000110] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000110` |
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
| **Plaintext Commitment (`SHA-256`)** | `34da525d9e8c7c3daafec068284c08e4537643a3a9ad4ffe909194f39f3b5c49` |
| **Plaintext Size** | `3071` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000110",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3071,
  "plaintext_sha256": "34da525d9e8c7c3daafec068284c08e4537643a3a9ad4ffe909194f39f3b5c49",
  "salt_hex": "c13f8bb37e0e42c3a6ebdf7994cda0572214c9f13cf9dc0947b45dc09b604e0d",
  "nonce_hex": "2f5dab4a42a708973d4d5835",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000110|2026-12-29T08:30:00Z|34da525d9e8c7c3daafec068284c08e4537643a3a9ad4ffe909194f39f3b5c49",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000110 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
