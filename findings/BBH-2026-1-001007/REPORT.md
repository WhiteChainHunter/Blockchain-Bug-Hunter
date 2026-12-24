# [BBH-2026-1-001007] S1 High — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001007` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `649fa101b9e144d2a0ce2d13d3f716676b1e08b9a8f64db159b06c4b9284b4f1` |
| **Plaintext Size** | `1401` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001007",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1401,
  "plaintext_sha256": "649fa101b9e144d2a0ce2d13d3f716676b1e08b9a8f64db159b06c4b9284b4f1",
  "salt_hex": "98a14f064bcdac3b01e6f44b55bf464d9ad5a496f507829de9eb6d478dc269d4",
  "nonce_hex": "d2cdb818b52e6b3bfcd8f69c",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001007|2027-01-24T00:00:00Z|649fa101b9e144d2a0ce2d13d3f716676b1e08b9a8f64db159b06c4b9284b4f1",
  "ciphertext_b64": "KN70QB+yEnkLxRZnWB+FlR22KZ7xDDur/oHkSUMzKjzRXidPJ0jqBZMIfPHOfoqoyKUY4GOUGwjTPbm9dMm4KpJgfLTWgiP54NpSvLVHIohbpwwVxO7Lxl737l2qJV4ievY0e8t5tLWN0L1Gw+MhULyfg5Pq1TtGBT1Bhd5lzpTyrq3FRHPPjfn1MEAZkXlOGLmMUl2dWdXN4FlqLcf8/rsD8QaH9ATrEHy3gcDTjdjluvaRKdWy9wiW10XN12OE6WZSH3f3o6C2V911PKVDwzH80Q5d8ZBHs92zMOIdjlBFVNnTWA2DDVh+S/+u11WZLgMvDizPvDmnewPGUzsHS9r7Cf9p/Hm+1Ujd4GqWzAukNcsE+8GPW1IfOz4Io7DDeItxx9LjHFJg5Fx5BZHthI/jccuS9MbYDo2dtPzoei5Un4hdio6iSc17TmPPfxDo9V6Gy328A4dEVZeKFLwxQvy3ISKitVZBiL2x4eiTlpwZkj5zhhqK1Mk2l7CDqmXtbsTogNhuubdREj7ifcLoYtKVpMg2z5j7s6HIF/sBM+X0Wom8qfw2CuWXVCq8xFbYirEwu1vHCTFOK4BgAAM3PqdjK1FpqSOWalS2PQ1kyUrjz/jAMxFN6emljey2cyVCiR4vllipbQOMnGzRv7o3wTfV3YtJSY4xXoXhk/LDforCzYqidPRotbvySKB2Dqu3cqFB+bH99XP3z+Y4K9w+E+wqt3JkALFBUixTbfWKzufh+838yaF5ov/Io5y4XpgFJoZ6d9Zi40pMkzsx+sqLbJfzIuPMICFBOVCQ3yJyGoQFLFVTtIRl2CHMXVen/gc2yZ7aouM1OiWyta0LVy6xtYgfjww28t81IgGGoMMlWO2W2O/5ZS2rh6bWaCdHmAfkl7BHWtFq4Ar5JWyUbcxIURekD3grTmwbhrpj2LNqCkP+f+P0wGVv3Pfn0kasDdhaPiIXSK/etZXXn1NWaWYRt/acDPL9gUcs2KKkKxOD+Myo6Iqzr03vy79LM3BPnEhnjySPCsUv2TEXBBMtEJF4qajb/HiW2VDgOWGVJpxIwG8w0xYDgoNzt8D+FXbtQwxgyBhp6zAFSfVYKFN5m4zjkSLGv2YPx5COUgPBTpW/U3KTjd19HcTlLZBwEMVH3pb+gjAR2389Fz1kgZK3/LW21fvF+BDPX47JpLWy8LrYzCrOx9ynbS+EPA1TJLDEXvbUcenUsIPGMySGvOjFPVD+dDe2r7jyn8HaN8YfDKIfAnzxUfzJk7B3mg44P5u/FnakC6+N4RVHITU+HUCLOq0GRERyX32hRcYtA3rtkRo7LROOd+h4RDahyix6ap1LNskRFrVkox//gOM3PIwQa1tOE4t9MsGKgv2Y5VHds+retH3jkVcEXJEcoDqN7yDj1EJq3gAmQasjWpMx5DeXnMyMAUzt/FkwohsYnqG9TJAqeUmsCgs4gxUKTMgxj/HgSL0tv1uOWuuaTVphXZBQ6zDATnZ0ZXpiiZM2ptRwaGEPqLde63u0DY+8yG4Snyyon8xSH1vCOnOSnQVjbSSUDemnAiMTxZlmxDOs0tIBiqWyreA9Nakr1d7wslVvuzJRuEzBEGu1FTGI66gbdVKxN+9K8G7FHgHxZ7vrrcAx9j4zPaRzjEJu8Nku7tCWGYvOzZLlXoyPUlSDyodlLvOhWDgUMLCVvh67ZlXZmsN6bJv9PX9knZKv50NMbxKIJtOY8usjfG5TIgHh6eC43paMSDqEcKJGWTGRth+1yTzBDaVTL4NMngbZzkNZJ86j7KZA8SRpiw1SBbSw75zM4QiB7Kb2bPzM1bi9g+sn4bMdFUu9xurU5RwLIpSdRwSQf9YK7R7F2jslMogNZYG1/JoxnWwHcEZUMnEH7bJG0g=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001007 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
