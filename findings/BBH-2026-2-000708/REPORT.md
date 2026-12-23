# [BBH-2026-2-000708] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000708` |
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
| **Plaintext Commitment (`SHA-256`)** | `df695e6b3dc6aedcff7695236d92af3206eb3eedf45a62c639fa8ccae99dad58` |
| **Plaintext Size** | `1927` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000708",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1927,
  "plaintext_sha256": "df695e6b3dc6aedcff7695236d92af3206eb3eedf45a62c639fa8ccae99dad58",
  "salt_hex": "482dcb63fd39320253c75f53bf15f52efce33558345eb6e737708ed7f5f7db33",
  "nonce_hex": "e56b9e9fa2bd49a60cfac70e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000708|2027-06-23T00:00:00Z|df695e6b3dc6aedcff7695236d92af3206eb3eedf45a62c639fa8ccae99dad58",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000708 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
