# [BBH-2026-3-000668] S3 Low — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000668` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `30f6eaf0bc3ff0abcea4e228ad6b851bbfb37956f1f644f0b9fbcb3225279156` |
| **Plaintext Size** | `1325` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000668",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1325,
  "plaintext_sha256": "30f6eaf0bc3ff0abcea4e228ad6b851bbfb37956f1f644f0b9fbcb3225279156",
  "salt_hex": "be4291ef8a1d9a643810628a75ce1d8900918916ff7ba5674fa1176e4588c432",
  "nonce_hex": "b89ddbc1e697b2bd04e290ce",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000668|2027-06-23T00:00:00Z|30f6eaf0bc3ff0abcea4e228ad6b851bbfb37956f1f644f0b9fbcb3225279156",
  "ciphertext_b64": "9PioMJpqnEkBZoV5tSVhh3GL0OI11Icm5+Tn3q7VY1Zv/P/YFiwcAivpDbq1rGHDby/xzSAlbexOy+lCXCzR6d6MQSTMr/R1BfejFkom0fgP8yrxzbtlBJw81HUoJs8f9RU+Ck5av8huuHCh0Cq7F8BqtX3tYW0pvwrZXU7vNiwDTw11J+nblzLtD5mnBxUGRhsE//DFxYtfc3GLE66oXvZz8tdpeoRsJiz46yNoEfCUAjPLziZiOGK/V9RECRG2S8q23jTek0KbJF1DdecZnyvzoeeaJwT4zurQohRpg+ooWlCnDwgtnHA/ZbHr08lvRvvWr3AZaJoyBBDrFF6qBOnlOPcLaaC4rymUy/84MTBWYmZfCs1SVMbyBwbDGSlyXkij3BPekuvKNmrMR9Vj9y9aQgQK8npg6xF4mfo5svJSlhfjUFRwhdmF+bHy8PfzTG2kvBRVi9bhpHR8xnNSSXDsMjNDL32a/CFLTxp9gi8zr8IMVdItQsug896GNg2DFD6yX8TuoMWV1D6fEvHwi0dYjQ34YqBe0hQ/REdBAxsYwrxDjjnRHjTuKtKkZoBFDBnD2jllQ2ogxKRt0YirQQuHx9jDwweYPe0h/ksfLrWAZsbgEFnNcEg8ogcd0BSrhfgElILq+wAFexP7oOdu337mldQDjM6Xd2nKPKE5Fa1f5NTcq8p+LzXaJHoMCQMqdcuGki2vHVGQMmPCZAm+K9csWGv/LQptFbBL7ZAekpGEPGFMEDJKnLpU95j1TV99DvLBDFPs2R+Am9hCdlyulsVN0rabOdud0NveVGJc88kneWk+KRBb+4+nsxvoT9YwIWbCbWYwdcB6ipk2B6R/xGoWCFc1Vcm3+C2NtpjXURfeKA6+76cr0s2A/zqLGwWeYqZkGHF/i5chOFnklBfA2RC79CrDa4e61M6De0GtyoildEicMA9JvyqkURRs1wVto9BFNWaX76rWo8cqT/R+vIshwcz9W+1qzjkaTY2DgOII3VoS+W/34c1fcQ1Nzz21hMTxpbzDSCVSbFWl3mjthxlXQWwAbH7VWpSUayvvbAyL3sSGGqWFE4eRRRjRrzkd9dYnE0cXf123bevQ77xIYnPfjwCjsI4PFynh6eBcYojauIuQtUeQjwhYAXHGmjqck1YtvsoAXQfV2oWa6IojRGruXMgzm/pmv58h43PJHzmFHxN6AL8e/PdGm88nAyckqrzQ8BcJQ6qZswDhuH48Ke+5lSOYBHqHqpln8P5ugPPvViur0yR5OpHAbSoMlKvih4VoEV1SqkJPnggFehJF9wTqwJ+VefXBueLTvEAUmTyuIpLxwmNQdzBYY2e3H1bB0qnlxeRjzUhJs31ZPcl3rpeMdcNLGeGKezA+zI+3mdAC9bL3iDoEtvtKmlakm8WwKjXauzgZipN4U43DLzc9VD0ZXiEelUer24sKnTJGzX+MpgcpDP+DjYwEEsXKCyr4x79pz7nwf+xYeir1AnuQiOf+CAGfII3EmPPnNv1FEd3cnlaDeZn6Gm3sg8yyqqs/B7i/ZWnpmvqBs3i7xNQxYrZScez3aFjAt99R+vEyiQCCSpAFQLvLT7wDZ+pvUmhaoMEf7g427juVlno1EhrP/wIQBNgT5g4axOk+9w4rTSP1Kd8JrlkIenYAJp84XTCVeX+hozY/NkNbJF+lN1jph6UKZpZaWAl29n3gICp5lDcZ+qB3gSUv2sy/6jOgGobCs2ZCglj5hTm4Ukjg0XSixFUerGfZNg/ylxwR1Q3CralK7uN+r4yj5c3kG5Kl"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000668 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
