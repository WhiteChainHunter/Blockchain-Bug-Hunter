# [BBH-2026-2-000711] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000711` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Quantova/Quantova-Chain](https://github.com/Quantova/Quantova-Chain) |
| **Pinned Commit** | `8e5c22896c90fe58e12c34c9a389a3402f2ef4a1` (`v0.18.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-qvhr-65c4-qgfc](https://github.com/Quantova/Quantova-Chain/security/advisories/GHSA-qvhr-65c4-qgfc)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTV-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3b7c7fd612037b588b4a2742b1983a90776160c5ad99e4b802bbc49c3d84dab0` |
| **Plaintext Size** | `2241` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000711",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2241,
  "plaintext_sha256": "3b7c7fd612037b588b4a2742b1983a90776160c5ad99e4b802bbc49c3d84dab0",
  "salt_hex": "e816af5d5a9429c4b1b60bac0bce051cabeb6f2ff46bead20bc6c2b5660f1691",
  "nonce_hex": "2fefefdc4b1d37dabcd6961e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000711|2027-06-23T00:00:00Z|3b7c7fd612037b588b4a2742b1983a90776160c5ad99e4b802bbc49c3d84dab0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000711 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
