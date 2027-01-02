# [BBH-2027-2-001200] S2 Medium — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001200` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [shaicoin/shaicoin](https://github.com/shaicoin/shaicoin) |
| **Pinned Commit** | `08797d2a17cc7e4123bd59a1a1598d44a441726e` (`master (RandomX-v2)`) |
| **Embargo Window** | 15 days (Sealed `2027-01-02T04:40:41Z` -> Scheduled Unlock `2027-01-17`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `shaicoin/shaicoin`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SHAI-2027` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d4f596efe979b47fa2baa030c91b697452be4f5da42a22373026ca67fcf4e37c` |
| **Plaintext Size** | `1885` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001200",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1885,
  "plaintext_sha256": "d4f596efe979b47fa2baa030c91b697452be4f5da42a22373026ca67fcf4e37c",
  "salt_hex": "1826d5eb95a6fac66f06832d0a999ef277794c097c5af93d18e553b47a81a3f7",
  "nonce_hex": "353cd0c88470b20ea76c9073",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001200|2027-01-17T00:00:00Z|d4f596efe979b47fa2baa030c91b697452be4f5da42a22373026ca67fcf4e37c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001200 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
