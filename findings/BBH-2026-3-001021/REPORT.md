# [BBH-2026-3-001021] S3 Low — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001021` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ced958b56414a36c616cc0cbea0df30c12bbb4947cc49fe6d8935731afbab85b` |
| **Plaintext Size** | `1254` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001021",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1254,
  "plaintext_sha256": "ced958b56414a36c616cc0cbea0df30c12bbb4947cc49fe6d8935731afbab85b",
  "salt_hex": "a875dbae20e40eabe61eb68cf5f0a2eb0dc41ab09c7922751ca2c6a8a9b71c22",
  "nonce_hex": "64d09854ffa823204ad2edf3",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001021|2027-01-24T00:00:00Z|ced958b56414a36c616cc0cbea0df30c12bbb4947cc49fe6d8935731afbab85b",
  "ciphertext_b64": "0zPjS+Nz39WTM7GwqfRYVulveosRFqXdpyjrhKlGfJBVBfj88ZX1Gevrwa3kxeDvWKO4ps4AHCGhoQtuA+RrH9D9KCHo+0FqKDrbkNcEBv0IZsDEw1xJ+HSD4yk7fqLauQdz/TgHfb21MbBIcNTPFFZyP1N5ZSXdUagWOXAs5Y9+f6aoi0b27nFERSKQbFMSodviTIM93l8WQlSX3GTqCLaDksdlMolOp+oIyoO19JNczRpRj6IDFGnuDOdtrHm62CR75JuTiXCbCBhPAXy8J0BxkgOl9iOii/KpniQ+R7PtOlH2ZLtbrYGqyHrwILOF0mAGlG3kekXnvC7TzKe3TQVairdbYHr+diX0m3O9BE7zTiZ4uv52b0K63k3ZxSXLYVMCDe0dv0ZlyAt89SBsweil0nJQEPmcl7dVIxy9L3TXWleCgRl9bM99xTWPL7i/oSUBINn1pttpf1qpRfuIS4e8wAgc9LUM7gOAN5skXDPvLmkSFserAzWvQE+wwg3L3olwQTfwlB+7V7lbi+xFv5AsefHEtt7GuhGbiTJ3QRAWfilwcN3763tQSURZpXyB9nq5Nf7wvnIi3lfgVCway6EMQT+KbWTqvyZTqoDBPVX9exh+2U0/0tpA5/D0QHQapSeNd9EYPvFM/8+yI5pd8X3Td3kjiDnERDsU4on6ZxgOMO9jSdttr5WVdfRSigtjWbwYyIWnudVQ2ameKzR/IuU6SUIGitEegZA/xbSs2GhtdZ/qE5bw6iimF3C3myURnHGlKNVlsXkWYolKDQyIQ5oKysfz1NAvj09GMbAmxjSnS5hR//nxbFQDS9ahEoU/JPv8isUnFDIK2IylIVMGfizHUTYs3aXNv769hP3M2pYUNwAOW6kd/0athWlAj7YFIWgUnTccKR6uxIRDeYRHqC2gBCmFBRTkbFRy+R2Qn7vwb1mIfmu1l88xomBx256Fb3XaMTCeqrIlaF+tnFvPdOTHEHruTIS1P7hgcpO9JTpuamIH5iTaNqFKHyrXift7fl6ODJ8UN26WJjpfskJegJhsemNzQ0dS7S1TDK/YrOnYuKoV1n9aWyn9SGKBdvR3B9j27b1Jh04itOAqQgqcbEvMdzXTlNKdLtpaMX00aHOq+xZpwznngjARkqSw2vd7t7nJCfFqwPa6otesmQuCSkV69aMUSvAeV9oaUhxN0uvwTfsElmnpT1ZzP2ViOpttQKJLh1RCjeZvg7RH3LVs7PHwt5RdoHvYNq0MVqlxUy77NpcDryzP1KrS/nk5cf33W1m5MkH9EcsAUC6bNahZIkeZb55SwynXBL6Ut7YESA8BeAuXrvXpVnVw3eoYNndZfkhfRk0x6I2WeecRoFLjgguCAyhppn/x9kS+ibvakr1x517kxM1C47rXS+qNEKGuovupsUNfbh0mOi/s7AhPBPBRk4g9RErZ+opRxF4TWgCjxRJobErE5skaf+v5nMaKIedWH8KltTS4vyWFA/y9+yGLXvi3oiIgArEvoEOtJe0GNinwq8FdfvccBTTahXRzK2O7sHYYR7uWCIveW3qxa91UQTyzUpIeUEhqOo1scfWWETUAcjxYpNH4V6fcrTXOLuvJ/1zBULmlNkzmxrAP5R7952WuElFlinoef3My3yB2QLJf369MHwPlXSq+8GgB7NMwJQVcHyDFVxa2ItveqYRe+dCR6w=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001021 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
