# [BBH-2026-2-000372] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000372` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `52059bf3bd853cb974fb96e0db866e16875df8ad47fc0f327cca4778a15c4b49` |
| **Plaintext Size** | `1234` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000372",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1234,
  "plaintext_sha256": "52059bf3bd853cb974fb96e0db866e16875df8ad47fc0f327cca4778a15c4b49",
  "salt_hex": "551dd220a2aa40cfc9e2d238a6c4ba231c08bb4d9fb7eb680ac8b639feb8169d",
  "nonce_hex": "50cf22dba3493d81c97120b6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000372|2027-06-23T00:00:00Z|52059bf3bd853cb974fb96e0db866e16875df8ad47fc0f327cca4778a15c4b49",
  "ciphertext_b64": "KdvpKfOzCgeARYWM5LCZq48dx/m3y+YjRnhXZxKR38VaESc0AZPouvfFgPDJgZo/uCC4BDUREfqqG0esGUgg1kgpWXBYbFI2rmBw5kg8ULKUxBvFignLQSkLd6eqUua0R+/tRKuJkti6Z5LumjYytwSurFtMKP6jn84k9XlHH5mj5WWPzildtUSK4AkhwzZ5BNPXpiD/fhtYraY1C4EIluI8oWbEs/WyKS6KWmbKTJ+BF4XwVPWaWXm9Qd6qN/+cAOFYO0Xr2n847yL9w0q4IKurJiIJs5Y+vHpsu5BL5mwrvINnLa52vhyf4PTpKFq40WtSkMBCDbcBMpCBvkI20wFVb2JBI1PEsUNT+N/eAXzkhty8JKE+xHdQSkipKSixmBubLRxPktDx54nhvoBX5pLK06qoFmdbbgEXO/dzHiYux+tuiEriffbpj0pgUlfdYJOJ+4CXFBCzrOBDr9HA6yWfRHC39XUmUX23X+q9GSoQZ+Dc+VK8/BE2D/Xcm4o6hA6JVLSnPWZditxpeK7p7XfEuqb53zxAfVePfBD6c1unqltoOUZOMXhJSH5dSWC90wLzj+iz4Ej462HjeVQllUvRFShRjQ7Xi23ZoeEFHnVAW2jmyDmW3dr1KCfUYCFklPHOhRATkNPJU3oP44kDg7cKCfj87PqyNlBvapDJzSuMHQzxhG6V2wHnJMrWuSioTnHqogBgEmd0Dv7ZGPFJ0zdObSdDWcIS/Cg3GrKcl0SGQgDz5ZJMdCOcauXesz6k2oXdp+fVPna9MnGnTEN9wFxweKTVrz5pzhyhZ2717XdBvVIc3n8ZL4MF8RCh2XHr8sokYMvqPUoY7nBa/dKdQiyqCbPYJFbgwtLi4YchdDwDvpD/OHcPkzBTetqKboM4dsQeHTBvYG7JXVv/Bu9LKq/QXyLUx/G2h9FWI5rBgJ1B7T8f9xLWA0KmfpngDLdDQUA2ePLyaZOzimCTU9DlEDp3ID5xJCUiZnPhjQOsLqg2C7+SCbQp9LgDuy9Qu4Q1AR2cCNbebZ5jcfdnl9e63GgpzC892QIgv3ktxeSm+QkMx702yVpynJC598ehiJ0vzjuolF1XlHnMicJzlABMUbM8LRyBenX8X9OChkCjm5NRbnVnQLvlvhSdsAMeDE1KZeRRbMr4oKY1GnkwkW6xEc4QH6U0PMfbSLnnUCGpSEi/VF6EauHjxprPZUyB9290ZjrYXeHwk18Cuhtpyry5QRpwC+t+Kn2oMvPQi1biplAkIhTnHcww5mfC29XZPLOTtb8Gf/kpLT5ejSiVXtB9WUyMxL3KKRU/DBQhqJe8q37+0qMdR8wqcPOahMfC9AtChWhWTnlktq0c1E0MyTPsvmfKyV+sIdc+boK8VH0WdCTTios4SrgMGk6klWT/kMdUbZsnidLlgm/MzRwONH5JsdjlxcB/rDTyUq30nyQC1GQuwUOic7oaGjcn2QoSN9njh6E4DRlr11OjMti+wHhyK/qWwkvmGsQO8+I3T4UdZ9Spg5VWwzVoy0fugHXts5Uj1qoF5D9dsizqA+S/8NIXlspG1eKMEHCiRjuGJIIygVtZlKOxOWi1UVQytCYvKGlDa8r2NQ8uOEXGSzAgkl4zXPxDzW1N5Yaf1khzy0hba18tYgqenMyBlahh7LB0nbphtF0="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000372 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
