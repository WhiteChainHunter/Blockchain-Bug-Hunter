# [BBH-2026-2-000286] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S2 (Medium)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000286` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [theQRL/go-qrl](https://github.com/theQRL/go-qrl) |
| **Pinned Commit** | `7fc537503648d6008f36ab9a8e34bd8ced1c2733` (`v0.3.3`) |
| **Audit Layer(s)** | Embargoed |
| **Disclosure Channel** | Private Coordinated Disclosure ([QRL Security Report](https://theqrl.org/security-report/)) |
| **Disclosure Window** | 18-day coordinated embargo (Sealed `2026-12-23T06:45:33Z` -> Scheduled Unlock `2027-01-10`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `8c613e4290a51e159b78fa0669437d0ee549b4ff91cf94f2d99dd8ebbcf91282` |
| **Plaintext Size** | `2239` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000286",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 2239,
  "plaintext_sha256": "8c613e4290a51e159b78fa0669437d0ee549b4ff91cf94f2d99dd8ebbcf91282",
  "salt_hex": "915f0380c8e84621df08370398582b195d10d130a7d48995223ceaeadf712edf",
  "nonce_hex": "62b914a83164e173aabc7d24",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000286|2027-01-10T00:00:00Z|8c613e4290a51e159b78fa0669437d0ee549b4ff91cf94f2d99dd8ebbcf91282",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000286 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```
