# [BBH-2026-1-001029] S1 High — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001029` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `a21217b806f512eb73af10fd3d16a0c014804122eb271964c8b833ea154cf106` |
| **Plaintext Size** | `1575` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001029",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1575,
  "plaintext_sha256": "a21217b806f512eb73af10fd3d16a0c014804122eb271964c8b833ea154cf106",
  "salt_hex": "9137284942a8481f5d6fc142d93b349d9a179bd6f24296d13b01064d15d518fc",
  "nonce_hex": "acacaad9ab6d9cdf8c320339",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001029|2027-01-24T00:00:00Z|a21217b806f512eb73af10fd3d16a0c014804122eb271964c8b833ea154cf106",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001029 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
