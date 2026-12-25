# [BBH-2026-0-001090] S0 Critical — Sealed (`QUBIC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `qubic/core` (`v1.318.0 (Epoch 245)`, commit `9078b911e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001090` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [qubic/core](https://github.com/qubic/core) |
| **Pinned Commit** | `9078b911e31e4d98c433a81fa54a0eb87ee13e24` (`v1.318.0 (Epoch 245)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:07Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QUBIC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `22aa9d69e90bd99eeda00c1add7f9e9a59082025bf3502e5dc75127cb7e37791` |
| **Plaintext Size** | `1435` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001090",
  "key_id": "QUBIC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:07Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1435,
  "plaintext_sha256": "22aa9d69e90bd99eeda00c1add7f9e9a59082025bf3502e5dc75127cb7e37791",
  "salt_hex": "9e223fac8d8d9781ebaa5f862bf6b0c0b2aa701ba9a964acb1b38882ac6cf00a",
  "nonce_hex": "d6808f446922d807b73e028e",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001090|2027-01-25T00:00:00Z|22aa9d69e90bd99eeda00c1add7f9e9a59082025bf3502e5dc75127cb7e37791",
  "ciphertext_b64": "lLVKELA+VDOIGyBDSWHglQKjto6+2/+i3fOO/LsjV8iSeSMWb0AELaSq7/TkKsH4D/MDGFZOisHSssGYWeaXB/IejFnp527yCXDA3fHITidNY22EdatqzWQq/UgFixOIygSOKncD0uFMSSYQpBq1CTn3TGRMr7zJDtY0a4S4Z+1buBY6qkd/QgNAhY+53uASKNkkUPaX0gzFXjPmKw6MBgdM+yJ3N0Ly5NfuMBDqW7gMwMEhnl1LsR3R7VWY62RJJtP7u1UbDDimTRzoVTYxxXepKcBwKwaT/gqDJ++VQLzhwcCLsZwql7Ba9iCSUcWJ2LGcoLZXwjlIZYVssqN+L/DIWsVsSvoI9v1rwBmpXDwSuFz/On5ar8L9JXfJbmUyvLmyrSNlKPuAQE25u7fqElFqmFILgCiMtRNqlfJF9hp8ipJ6hfMCcr3XLKU7cs+huklC2oVj/l+hZ4pJgETpRwazchxSzQIDIZ0yxHTt4il7jMsSmnbDmk6xlES19kCqrwzFFwZ4qnbDnMJWXSMB0uCkcqKUyVRpSVqx9od/iLXay4hZavMlJEMauo+O6tFwri8ULtDcoGmny2ehp7uMWyQl1cUxL/NkGniyPsXihpB0+QLoLQ5LorEZEz/bhy0dSMKMzGR6pTyj5ciocagsG7+2cYf6b9SPTLBRlDYPJ5FpxyDC4u7LXOlMVkt4zaRQg0giaZU1LJiQhaY8oMup9xyMWPHGRCjjWRU0oJaYMIkQk7QggC5seL1yvfbFgLgeleaZauJX3t8Fc/5ovpJMTgaDN4aTjly3vwC2Zp+wPNBGpncc6jJP5xflP9/fM/cFevPUvtO99c7Cr/7jepHYaAQc78r21VnBPCPDSiaQ6ZNuAjcp39MfeDxFqeSJE8AsVZicwotQ81NJdTK2pF9RJ04853lx2Ps5GqcEHDSLVtJwu4fRisMpXIRnBQuE2bxECZefROwmHLtT7s1snKN62ap2yS5r3rWijvJv520Y7kE6sNJ1Sy+u4YxczfITGzSGxVld+A4LikKoRlcQp1egoZROwa3ds47wIlTrYxovtgI481sFKQhgy7VtjeAL4SATJfT9i3irTTRo3hatrE3paYDkfAXn7vtJhbmJ04Hde0qtpHatQRrciatCewo4CdaHz3X2I8TjNsWIkMQapMIoKZo/XvBIFG9pAFBM47iddeqGOSEJb1I5I8vx7ZInh5XBSwYu4TLsy+PQXyWj1loXpfx5POr67C0b7sm0K/LEaVskT8YZK1FbtrAVap4sOeQA4MHSY2kx1kH+9FN+++7008QLHX5Dp/mypDdBPVP7MGn8Pi/UBq/Xl0fsvBunysRtkgyzsXA5bMGVAcIGO/+V0E/kFY6qjDtD1ZakKbufiPFymaHPuq5prgs1PCEjLjwF/geGm36yISuNtIT9MeSLYLgb0UZ36KSyAzpBm7Mz8Tg0U3jFDiR32gwPMZ7kClL/LVfekrTwSVe5AE7JeKH1p2R/IiVSaue2GvhlwTL542D2yibzvEpDIwnEBVjLoAYzFHaTiNlxmUOLNs5CMrxu4dm6BXCbm0qv12ZtSGmi/I5CiCIfj7tURdtOkSpBbDPLZcuLjUX6vYdU6rQ012FJdKWI8iUoF2pkeTioHP/Ax1XTeuGDtEC1rY2iOH0hQJ/PxNUYQCRlbgmWTswNuGOctxzHJrffgT4FnXax2oVutDGL4ryMF8F5F9R+z07WJZFZ0IuLnhzS0160+O/zb70tRatVUhCIhMKwtFZ7kqn83dWN0Hcijpi9AJEGK07Ok/49sCweLIyeHJA8wzR6K+De4S9e13egBIenzyUj50JlHJy7JcY/zD0CaBGfYevoGzBeP3ZOObEcKLD9DKOME4o7hKDXs+/6IDXObYptdM7iIPi7Qj8OOeuy42jTyAlGGes41KecdXvdgPmFM4o="
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001090 --key-hex <256-hex-char-QUBIC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```
