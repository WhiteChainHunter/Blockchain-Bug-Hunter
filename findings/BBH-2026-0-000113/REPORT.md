# [BBH-2026-0-000113] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000113` |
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
| **Plaintext Commitment (`SHA-256`)** | `77683897981b512d8f5ff98152f32fcc3d0462a04df516b68ba9f4e520e37358` |
| **Plaintext Size** | `3232` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000113",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3232,
  "plaintext_sha256": "77683897981b512d8f5ff98152f32fcc3d0462a04df516b68ba9f4e520e37358",
  "salt_hex": "fa3bb42898a5889a9948520291c076c38f2b95fceea22bad5c3bbafe345f2542",
  "nonce_hex": "344530baae3fcc3389ebb9a6",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000113|2026-12-29T08:30:00Z|77683897981b512d8f5ff98152f32fcc3d0462a04df516b68ba9f4e520e37358",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000113 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
