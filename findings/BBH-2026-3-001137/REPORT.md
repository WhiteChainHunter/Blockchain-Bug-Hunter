# [BBH-2026-3-001137] S3 Low — Sealed (`BEAM-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `BeamMW/beam` (`master (BeamHashIII / BVM)`, commit `86a60bd5a2`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001137` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [BeamMW/beam](https://github.com/BeamMW/beam) |
| **Pinned Commit** | `86a60bd5a2d388e28b00379dc98e68994d78961c` (`master (BeamHashIII / BVM)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:26Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BEAM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `8d059d4242ddf945ac23df2635abcbfcb8452fc7d0a5a2e743f6fa1fe4cac5e8` |
| **Plaintext Size** | `1092` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001137",
  "key_id": "BEAM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:26Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1092,
  "plaintext_sha256": "8d059d4242ddf945ac23df2635abcbfcb8452fc7d0a5a2e743f6fa1fe4cac5e8",
  "salt_hex": "d5302a12ee1b35a1e32462a05ce8aa731f97b4a4f868bdd45b7edaf544562e02",
  "nonce_hex": "d187de6ca595e307585be5c4",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001137|2027-01-25T00:00:00Z|8d059d4242ddf945ac23df2635abcbfcb8452fc7d0a5a2e743f6fa1fe4cac5e8",
  "ciphertext_b64": "i3nPLx/rwJYhl8YcKnwYYvi6cVKaQDKQirJb/hqz/EzkQsJdQM4Rw4xFnU3cTmSiEMTd+ScTky9aWybuC1+xsHxWPcdHKKCx944jHcLMdi7VjSOiyfjZRufogs9Q/ll4KA3SscG61zKgAILfRN24+qamGHlpI7vS74HFCfKckgqYr+/15zUQeDdW6e9Iv0XiLLYKc6Svq+HMNsY3ni7GVmYNtoIRI1ug91RkwCDuw0vrtjRFXUi8jGl8qXDSK1N8YStrNW1ChIv3if921BnFht6SRJiNofLOlA8PnZjoxGgXNqFEzg7r0aW5xldEpFWyD2Le4uxYVPa2DngnbmS7Z0BFnWXryv/01q+QeZzEbGcSKHs1cwDhb+uCL47JsMsZzjBM7AvqsL82ATWBg9OjDWnZ+0vQGByWW1qsvuT3ZZ4k/iRH4Xr7bf6u/V4M/EOyzze219p6TSDB/0nDV32mBC0FWJBa+s8IIhNY76B40AFI4DxQjoQssinKuGIK7xH4t/LLWAFnlBuCOD9UtuzdgodQeJ0zUE2F17nl+z6ogJleEYSu8PTUhISRZi9reupaUU6qBvAJZSzrDdrS9Gd8kNRE4Nq3tAIxhmJwiNAf3GaFWg/J97Cygt32Jvvjp2Am+zF2WAPhyxI1B/vvx0P2kY/uxa0A3bgBINJmqn2/5R1FY9LLOPgVGqdD5VH6iMJZyT59QeZjZ9ZcDrmxEbVj4wdzyFvrhzZc8eGcx91KbVR1fCpNiHrdwbLcLqsboGDiNzFre21xLaz5zmAa1gW+7f/glpXwY4q/6Mox/XGokHHgxKJMpjozyWQ4MvoCGjSMOkfblR4429dikPPo8Ob4QZ/VvwbOR7pd0Q1m3P9Z7/J8G7vH17rsr7FXnkbtVt39wZYFebRAq6QR5FhaS9CrsjpAV9us+t+AxjgCaeAViTKbEHd6SsVIl3/69m1gKMGvpW/s97auJyu4IcnasR1028BvH4ucynDuEh35pPXS370ChWtwYJtqX7PQxpqc+NmCZDNt0oeqwSqbhs2CrPOzJQavxYwYeyYDmDMYyJ6AjaxRO+JBdUDr2AcGWyX+nRlcGo5+aiRYqmAH92HJd8tyX8u2iscej34BJoEtSvoanJrZ3G0dYwte0NpCXwTKGPmKxcFaxeIwW7q7T0e6UfpdBu3pCpcj14sz0uegOHRnzTvJEffPBWiT9n4DEhMi28I0qMoYQyWIVQqOA1NZJ7zJJjtVGJHzSbTN4e33SFmsSAEAz87p61FnIosGjb3TbGRHRwf5EdLVNob6pebHx8GOAH1/s33tnLdj0T22Ps8bBNwvuiPcg18PrhhAPg1P8BReIcK2nLP2WKkghBHdHTGp80SbFs/G7I58pkIzqpvIlFGWJuloHFz26vUPbxz/hqxU3vBQr0J8uA3DKPkU8BSSHyV93oRlk0WMIskfuCXmVdCrEiW05PTuflGV7LX1d7tvTab9/Q=="
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001137 --key-hex <256-hex-char-BEAM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BEAM-2026 --key-hex <256-hex-char-BEAM-2026-key> --write
```
