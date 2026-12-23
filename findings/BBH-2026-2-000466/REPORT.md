# [BBH-2026-2-000466] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000466` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Conflux-Chain/conflux-rust](https://github.com/Conflux-Chain/conflux-rust) |
| **Pinned Commit** | `642b974a6dd7f679c660d0e6387be601f280a473` (`v3.2.0+`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3r75-g96q-v48f](https://github.com/Conflux-Chain/conflux-rust/security/advisories/GHSA-3r75-g96q-v48f)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CFX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5022b96f051e8f875192e9fcb76cad0808b30fafcea69227833045de6fbd657c` |
| **Plaintext Size** | `3262` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000466",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3262,
  "plaintext_sha256": "5022b96f051e8f875192e9fcb76cad0808b30fafcea69227833045de6fbd657c",
  "salt_hex": "f846f505f1c3735b1ae8429f4c0cf3fed9969f6d0271cae823c66a537a08583e",
  "nonce_hex": "974f744bd9b671b47a3d42bf",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000466|2027-06-23T00:00:00Z|5022b96f051e8f875192e9fcb76cad0808b30fafcea69227833045de6fbd657c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000466 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
