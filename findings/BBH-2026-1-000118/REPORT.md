# [BBH-2026-1-000118] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000118` |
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
| **Plaintext Commitment (`SHA-256`)** | `3566555b5222462484b807f332465b172214ee9c2e276f317b1ed31fc94d7c31` |
| **Plaintext Size** | `3026` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000118",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3026,
  "plaintext_sha256": "3566555b5222462484b807f332465b172214ee9c2e276f317b1ed31fc94d7c31",
  "salt_hex": "f56444149b1723f652d215f780d13f97e048d565ec75e679b906dfff17a1f671",
  "nonce_hex": "6f1792fe7183d350aa08c8a1",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000118|2026-12-29T08:30:00Z|3566555b5222462484b807f332465b172214ee9c2e276f317b1ed31fc94d7c31",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000118 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
