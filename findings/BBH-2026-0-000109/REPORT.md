# [BBH-2026-0-000109] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000109` |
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
| **Plaintext Commitment (`SHA-256`)** | `9aae7dce0be714845562b385a5e4cc0c331e2cdf0cee86b18096794d12ce6b94` |
| **Plaintext Size** | `3168` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000109",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3168,
  "plaintext_sha256": "9aae7dce0be714845562b385a5e4cc0c331e2cdf0cee86b18096794d12ce6b94",
  "salt_hex": "267a55ca61d1eefec7605121910755d2d823ac65e881632730da1e4fea6cd93d",
  "nonce_hex": "c976195d989aaa5861e88705",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000109|2026-12-29T08:30:00Z|9aae7dce0be714845562b385a5e4cc0c331e2cdf0cee86b18096794d12ce6b94",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000109 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
