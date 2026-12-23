# [BBH-2026-2-000511] S2 Medium — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000511` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `a76a9a79b705a0b83b40dab8587a49617efef1c197e0d38147f61deb0ba0ba5c` |
| **Plaintext Size** | `1433` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000511",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1433,
  "plaintext_sha256": "a76a9a79b705a0b83b40dab8587a49617efef1c197e0d38147f61deb0ba0ba5c",
  "salt_hex": "bc00dcd2ea1eba5a78c20d1c0e946394c3df183bf5f958ae7996d7f6adb0fa76",
  "nonce_hex": "6d8723a5cd9bb3b5970918f9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000511|2027-06-23T00:00:00Z|a76a9a79b705a0b83b40dab8587a49617efef1c197e0d38147f61deb0ba0ba5c",
  "ciphertext_b64": "znKi+2MDBj0SWXCR7JzvCbygl5wTTNtJJYQ9Ln8RN4Olu2VVlc6h8Q74C4LuKN5lBdCTtZjKN/rKWOTmUuEqQdG3R9fLQeFyFv+ZZiQlPFMuCd8g0yBWx1Fll/TfQOvh0pQA38gyJ+tDjOdp2TY0e+957p4k63lXaBRsKPCo5Q3Q3n2BIT2NOivFSnCdKMvnbXV+ygyEjusK5OG0JAZ/qRSKPp/JqrHh8/mLu+IVZqP5IkmKTgZFOejy+rRk3ncgr2pI85IrowFEU+Uc7qyIvrMzL1UH565coGPivKjgk4GORVCHB74H84Xt+/XdirgJkqIaDhEnohtxxx92EZGM6BL8jKyzFP8aBWHaQ+JGCJuZZ3g+NmfeNwxmTyqXrFI//8oWGQ4r4y2ASSh/J0AU+tPESOFF0LfKyg2G9Xn+z6l3kCNV10oheGosCW6RLZHMjEyM704O8m8O6wfmFKJKuDOOQe2KkcJtDkZNtRWkXyr2olainXSSTh0uNFVJWQ/TbmzBtKieDFWVZsQrw2nEJD6zwlgMNmYtuhdfEMdgmPMWFW+RqyjZNWGQ6tTNwoRuABW/3d6qaGCQ32gMUcjqsJuBx1N4HCQf5Kco8wIOTAWyidUn5a1wTGDGsbeMjPvtNcSjEgRIowHlJyZYEWtC/aXnrVg8Dx/TqLMmZDv/CY/rRpnBGVv3wtPB+KYXzDkgAJtMtZkiBO3hLd/09nTRDSO3Vh5N5rCoTsKXcjoz03eu3t/Ln6Wy7Lu7Pe+4xk5x/dYINEmR7BxdcljqTczPUzPAN+g6/wLI64akgD7rzND5wCwQuZtZ3s5N2CJiQvd1vtHOiN8riO2SprH50Iu5s5nGfc+KhKD23gKMah9L/JuQiXJLs+qG44kICU6LCadTq1u6DDu6a4WCntCNyifa29euxwkU6dCKELG3vc4ncHzTavDT42P8DKaxr5qLHG2igOcsTOCM/fBlti4WHPtnjmES2vJVEMG3yLCiJqayfLjDe0ekQfaSTTrffidd3QCVAvJKR2rgITwMu0JBAN61J7UqY4mZV75xUXibMc4HAKTUJp0zoF9O1fY0AK+zHlHWIBG0t/VOBVciEUC9O8gm/h6AZ6etM+cC/wDER7USYQv9igva2S7eU7uTCqPU+rW2fFF9C2tPvN6ovcAL24POrdgc3H4rDSCbZSRTd0QlxlYOTBFNGXRkVVS3xpMc62HHCQPyEiEON32QjnlCjIH/oIc16ClLGI1ExtcT11YNr9E4PPPcOMN/4LN1lhoQPU5APtvq8D6CSC8/AfYWVdyYc88zAj8eAG2BJ9Otm84iCjmgQ17ZeM3gGbBim/ZFxGZLUoxgcX3d9TZTCFh+LNXaE771wXjvqd4E0QrqRhddVu0Dr+l8IeLw1asS1V0fENT8mmORo6XJ8pYoDVVCgTFFk5pvbT86SzxZFDBzREYIUyINbXDv8zkEZyK18U1zGIHvJMhQD7MwIkJXCBOi8fxX3RhPqe6i3l71upsohyIFn/G+2MCWpTJoqtTBwuf1S3ppaHwuriJwLw6GxuqllW+QCFAzKydYWngT6/oE0NeGaIaVGp10OX/B1LAyOYjU7o/CnZBsV50V90iCa+LOVMZ84QF758dCS+mrYoueWbBu9AsTPt0lvpAp/SmSOWf1Ul04lfn7Ph0rnMZsemAK3PJ7CMgvO6m67C0Sgnt2Du3zB8BJZPNXnpFDVYBa3FCC5zjEJpACfNqMULQyn8U0bOn/LixriGOer68lveYNH/8d7fo3oinJnVSL2TWxVWlsieom2tIzxlz2/WGLK29+uytipFBsVTze5OTbNI/lcVCb5pNHbYmdytWXCdGIWfZqasHT5dAfRdTnKyJEPlW66nQcsSF0AYa7ouN2xFcie5o+P8JtPvljus2pf9BaYIYCkO2vkh1uihGvaT5O"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000511 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
