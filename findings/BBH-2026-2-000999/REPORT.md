# [BBH-2026-2-000999] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000999` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nexa/nexa](https://gitlab.com/nexa/nexa) |
| **Pinned Commit** | `da0262d4297a7c10595e985b4e7c4f7ba0178f3e` (`dev (tailstorm-k40)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md channel (pending send) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEXA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `09e1dbfe7f700ad63ce66a6aa313db72d701c366197ab3f360f28a8639fefff6` |
| **Plaintext Size** | `1611` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000999",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1611,
  "plaintext_sha256": "09e1dbfe7f700ad63ce66a6aa313db72d701c366197ab3f360f28a8639fefff6",
  "salt_hex": "b961c6c87561055189c0680a1106ae7630ee670dce9d442aeb293c478e3a05ac",
  "nonce_hex": "3b14c038a525fc194fd6344e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000999|2027-01-24T00:00:00Z|09e1dbfe7f700ad63ce66a6aa313db72d701c366197ab3f360f28a8639fefff6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000999 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
