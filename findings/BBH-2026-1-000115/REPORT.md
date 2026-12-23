# [BBH-2026-1-000115] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000115` |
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
| **Plaintext Commitment (`SHA-256`)** | `6b4319c7214d10f93cf3b3b768b240e599dd3d84ce0cf29497a20e468cf7224c` |
| **Plaintext Size** | `2307` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000115",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2307,
  "plaintext_sha256": "6b4319c7214d10f93cf3b3b768b240e599dd3d84ce0cf29497a20e468cf7224c",
  "salt_hex": "7a174699845aba2dfb6696195371dafc2e3d7c7dece304f76b3203227874222c",
  "nonce_hex": "3303ca11248c0e3b235b7d6b",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000115|2026-12-29T08:30:00Z|6b4319c7214d10f93cf3b3b768b240e599dd3d84ce0cf29497a20e468cf7224c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000115 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
