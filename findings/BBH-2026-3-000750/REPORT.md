# [BBH-2026-3-000750] S3 Low — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000750` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f25232c6f6d6933fecf9deb5f6277e9a0b6a2096d22dd63f97e87ee3fe1bb5e0` |
| **Plaintext Size** | `1145` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000750",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1145,
  "plaintext_sha256": "f25232c6f6d6933fecf9deb5f6277e9a0b6a2096d22dd63f97e87ee3fe1bb5e0",
  "salt_hex": "a54bd00e64b44648741239c63861377ec35d0f4fd98c8e4b688a9d11f522b569",
  "nonce_hex": "879ab1f877eadceaacd4df5c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000750|2027-01-07T00:00:00Z|f25232c6f6d6933fecf9deb5f6277e9a0b6a2096d22dd63f97e87ee3fe1bb5e0",
  "ciphertext_b64": "Ra89fP1OtsXZs2tVJqgAJMRgss3sz/aiNHIYKwwvlpYUyinEceoeLu2GbruO8JbKKehMC8JtTCm6kAI/jhMpNndGFHerQTCUjh5Uw5OnfF82CHvZqGiRadexUmkB5bD4IrGm2+10i3edhm+Qk7sSCeMYr9lCy4dKvYZqesK2g/e7pO+/s37hSxrRSaxoSOjbPRNzL5TVOyOBfVK7wNoB18U4v5HCdFo6qMulPLER6jbmhx6obl4xtoxE8h3SUAc7zY3BQbf2ndnGl1x4W+eNKxvVEKkNo4xDodSzGkxz+lfnx3/qFhXN4AecNN1mxkfg1ldLGxTAlESBSqhjwgUZmAcIagbjS2lIojghPU2cF5JA/g0kW+XYOIImE0yuAR633wKbbUWGw9tzn/MFs7lfoU6DzgtLh2EOtspC3fICoMhxQxgImrKwzqR5Nlq5V93+Y/DZYEpttpRKqQu60Kx2pJo5/U5AJZXvFOtrG+Z3f9FxIkUQnWglXEheNiFhcb2Yy+CF9dT5Op02FLdFps7K+42Zx6z42QdKVSR2FfW+posO96V2t9BTyRfT3M34DMbS8zackksBccqm5YLb0Gi0RecM2GA9bSlXQxEvxZvsFeFe3SThZVfxebnZt7w21gl4URCSo/5rz4dyppxYrG8b2H/v94Ru8tKPC2fzIzEa3NktGmAHHbEUXItsxmnkqYFtMAAEKTesQEI8vDAk7C/6dZwEVG+evdOPJoe2wCdDaE4HW5clVQwsB3oU5H+LWdXTrEdwMLfoOs0/Nv1gjDVrBsSuyixR4PDWBONPpW2emZLfpbBs6I/zGWojNbcJOxbayi1p3hdu4f0LBTVqitfaF254zGABCDQ7JfIYAZAeUT8TMptdcqBVUp2urczcZnlYTnvEFAZkfD1PcooIpUmBvkJXooo7KMV5GKWX+jLu7cPzDk7zkL2pFhN40frGuY0cPbGvVrkBUc33SNsoyVJVfzLAXrIuPyEhLI4GQAMDUFApghHEIpm4C90IDZOz5Cgx5wevJdpOHFXQzfg6XEajnlv0gWvgE2MoOzcSZSduFDiU3/7X6EtPcu/KK4xII+ec0lYU6IV/STs4hhlRRdtMMc1tA2leDrV70BGmmp9DUTRSHJmiVTs8lmfT+KQ8cwwXsm3Kvcnw1oImkZ3WzQBFcBQuI0u6QWVwpDHg7Gv98ha7zfFZAreHAyD1P7xyNH+tgyvjXlYPmcjhlNR3Ii7mBTV3+/AwTPalj5Xx3Yzbd5E6nU+A5Lv6hfQUem4cpJsbOaCTAmb2ksJXeKcI+yaVx3/ZguydgAl5HbTrJyT2HqpuMu2dCJaSa58VoLHuNyYFlo6jhMYzU3AosSr/sR6RYGwsltmlpT23o+jJGS7ZdW0nTWrdlvTGQKB4dNXuL/XNKm6Xkd3MPrYQmXqGymaNgbyyTYlydea4ft/2x98TXDWjw4RUoHt4RW2EHJMAVPI366/Sws15D/dnWkskA3oRK00ez16rZyCe/2YgPM6Zfotx/2Lk2VlwsPTOgAUdQi62FmVLnIEjMD6d"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000750 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
