# [BBH-2026-1-000117] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000117` |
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
| **Plaintext Commitment (`SHA-256`)** | `63efe744b5fb38449e01b376ef4912354abb52cb21a784e54943b678aa1cd95d` |
| **Plaintext Size** | `2855` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000117",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2855,
  "plaintext_sha256": "63efe744b5fb38449e01b376ef4912354abb52cb21a784e54943b678aa1cd95d",
  "salt_hex": "9e6f99526538fb529abf3d94dffe217523c0f3925d1111370c618007979c93e6",
  "nonce_hex": "04e7aab0e32089061ec0d75d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000117|2026-12-29T08:30:00Z|63efe744b5fb38449e01b376ef4912354abb52cb21a784e54943b678aa1cd95d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000117 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
