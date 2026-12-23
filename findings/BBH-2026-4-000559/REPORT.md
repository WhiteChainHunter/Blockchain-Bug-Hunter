# [BBH-2026-4-000559] S4 Info — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000559` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BAB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `dfa10f54ec02aa563376b53d8502ef4fbb8af62ed30d67c955ed58fdeab61bb8` |
| **Plaintext Size** | `1266` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000559",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1266,
  "plaintext_sha256": "dfa10f54ec02aa563376b53d8502ef4fbb8af62ed30d67c955ed58fdeab61bb8",
  "salt_hex": "8e9c2c9944bfa03ecc6b9c1bb5200b411a0415515d5f1486d9c7620ec5f551a9",
  "nonce_hex": "755413313fa659d7ace8ea86",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000559|2027-06-23T00:00:00Z|dfa10f54ec02aa563376b53d8502ef4fbb8af62ed30d67c955ed58fdeab61bb8",
  "ciphertext_b64": "J9EYoc1/BOYJTOOaS0pb5TojCjgN4BzVBOPlAVj30V7PeUXZR0qlSe5o0g81RBVOqGaeptn94h4k6mvmI8CqQSe0xI/Ygo42bnszbXiqU9jCVQWp2Ox7gjeD8sMbWEOc5g275cq8a6HeGrOSGXGcdP4wfhoto0telHR2gq4sM0txjLHhLrrLarAv9rVc7NySl1Fif08f5BlrwKregTVzn91dHiKvLbjfXpqyjKmrtkcET6y935ne3/iV6qzFPmY1khMM6YrjvUdvrGdyRG/+L2yiupjXGoCdmFdAzSasAttNc8T7FTuvG/efSRH5OZUCss1Dgff3nVxotOBmIqxPWfhJEB0Jk2rI5roNZmfd2uE1LS0WEjQEADrRWsF2XL2eFwLmFJNR7g0zCFyZWSc+E8NsuhvjF4jCAAWw0DKwCijp07y40fTN42Nn7xNYfaX5ThLkxXmwfecKhcZwxpi0tISGlX5PZZEA+A6ezL9nqGA4zcUchB60loU8E7+8btXi6cMRhxjOpt2brwAAFHFx13LtSG0ngwERpFl2iCSZAVx9hbABX6Gy9/dYsTL4GgjsPQ+TQavIKLGXTsCvSHjU8vM/G/CzqbVxKjyU6cdYnXWmf1aVJqrNGPQz7Db9t3l0j2UaGRkhmGe4DIvdarMuqsC0fM5cAj+JLqG0k/C3mBm+suqWHsPw9cIhnw0vQ0bkpOmHKFeFteIxp19jxwfdSsAJ3kBEowqr5VrHEOHtNe5V6LkjkonsGS6S+a+eDy64ArlXToADyQfDxMdrb19yVCeJNBbDLWVz61qQvbsNaFd052DwCfB0jlSoTbC+9/HRFqsgjpWAlwj1OMAEaBdLSw31Ok63spnGbzt1XezKFsmX5L1kuFCYT3yTm041BblHhQlbEInQv/69kjmTpf8VaNBvceX73MnGu5R/qfwgIg2dCRe2zcBIsqkQN7d6E4BSoCeqX/TPjrw1YB2IU/R8hvzwN0ed8saGArZhYPL09oD2wtK3mHitTlE2xtk1mxTZqlP9YpQN6rOAYGXgMEJlcfN8zJ+5Ezb/IN6h/UO7AGBdnVM8yidfPkgmxm0jcC2wj7J0+o1CcFUnkOlB0Z4d3rwHhq6sAwpo5Mb4s9eD9nwCxd16i5kaFP+Hi3KCcOkV+8io7eTSSzelAoF3hBvbZgsce1WqfeSZoctTwm2KW9QGODZkB/bwEZL5xEACLFjAo7frOMa1ktMoXGOsUXHEhiI4Hq9wl1LfQROA3ci3ydTI+k7KOSCyCmMkCmIAGoY6l9xsJ7ND1KsvG/iVi9b01VfmS4OKKRRG9BHjN48GVaH/Nyf52sXl5UEQC/8OaVuD5gPUjG1shp10/o/bPdoGyM3nMTx5OMr3r/mGSQNOUlO2Pc7RoGm9C2du8Oo8gNT1XfdJKsGWTlEDS2qvjpWtJG5k+AgA9aNvsdD0jOHh8YbpOPCMEjTVPOa+L+IaGL/K194c9gJiX4esnjlVUAQz+/3Y8lbv5XoW/FuJLab2AmE9WU14H6WLhe5vmBHe2/LtpWkwL7lWf806nZEpQgq7TSdFSmJXV823E5BDUr7Lt10yBFRiSiZ+6H/Mn4VCf49a0QindLGLPM2+tPNrgHoebSJH+jLg1xltVHxuRXFEulwpj+LUblagKebjEx6QmDMHeqkWwUXMyB55XuMYkj2UP5b90QWP52irU6e1dsQGvo9uEg=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000559 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
