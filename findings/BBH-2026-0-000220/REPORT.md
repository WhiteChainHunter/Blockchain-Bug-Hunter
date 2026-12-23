# [BBH-2026-0-000220] Encrypted Security Advisory (`INIT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `initia-labs/initia` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`INIT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000220` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [initia-labs/initia](https://github.com/initia-labs/initia) |
| **Pinned Commit** | `4fbd602e218b4e902d2c62bedd5d7b1263db47d6` (`v1.4.11+`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T09:29:18Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-7xhx-94vq-r7ph`](https://github.com/initia-labs/initia/security/advisories/GHSA-7xhx-94vq-r7ph) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `INIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `da0e4368e73d5e6754efa3c260fd662442da880930ebe426f90fae46814f384e` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `6c1f304b7b7cf3291f747999a30a4e46f59ed1212edba48c41219218a175e98c` |
| **Plaintext Size** | `3672` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000220",
  "key_id": "INIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "da0e4368e73d5e6754efa3c260fd662442da880930ebe426f90fae46814f384e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3672,
  "plaintext_sha256": "6c1f304b7b7cf3291f747999a30a4e46f59ed1212edba48c41219218a175e98c",
  "salt_hex": "5f5ff5a4a3dc88e283b0da415ec1e035526da57042296895ccd8b94cf74c2cbe",
  "nonce_hex": "39c1ee459c9bb24111941747",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000220|2026-12-29T08:30:00Z|6c1f304b7b7cf3291f747999a30a4e46f59ed1212edba48c41219218a175e98c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `INIT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000220 --key-hex <256-hex-char-INIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id INIT-2026 --key-hex <256-hex-char-INIT-2026-key> --write
```
