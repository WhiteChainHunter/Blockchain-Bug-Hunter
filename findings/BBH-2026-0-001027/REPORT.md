# [BBH-2026-0-001027] S0 Critical — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001027` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `966c68b5036a236c818b46a0b7bc73839c35f853592e81d806e7136cc1c5c0c7` |
| **Plaintext Size** | `1758` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001027",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1758,
  "plaintext_sha256": "966c68b5036a236c818b46a0b7bc73839c35f853592e81d806e7136cc1c5c0c7",
  "salt_hex": "ca8b9764c19d03ac64a8e988371cc8f4d59ecd05d97c826cc6e118374007b297",
  "nonce_hex": "152e3e27a3602ddbc0c00a9e",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001027|2027-01-24T00:00:00Z|966c68b5036a236c818b46a0b7bc73839c35f853592e81d806e7136cc1c5c0c7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001027 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
