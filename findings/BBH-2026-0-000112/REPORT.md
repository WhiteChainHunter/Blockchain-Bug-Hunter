# [BBH-2026-0-000112] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000112` |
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
| **Plaintext Commitment (`SHA-256`)** | `62e9fe374010c456e622c82abb036d2d3791a94eb7e3ed07d940d002b559a50c` |
| **Plaintext Size** | `3003` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000112",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3003,
  "plaintext_sha256": "62e9fe374010c456e622c82abb036d2d3791a94eb7e3ed07d940d002b559a50c",
  "salt_hex": "a2a2bbfe1e4e9bf35bc35c16ce9ff50512e824f8a39f0631566cd894ae8bd71d",
  "nonce_hex": "5acab78c0a554d2ac76f2159",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000112|2026-12-29T08:30:00Z|62e9fe374010c456e622c82abb036d2d3791a94eb7e3ed07d940d002b559a50c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000112 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
