# [BBH-2026-2-000403] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000403` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0332ca36c2087560fe3dbe3bea5ea9caf14e75ed44c0e1e66ecaccc33c45c12d` |
| **Plaintext Size** | `1193` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000403",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1193,
  "plaintext_sha256": "0332ca36c2087560fe3dbe3bea5ea9caf14e75ed44c0e1e66ecaccc33c45c12d",
  "salt_hex": "0df3ea0ffcca558926272fe4e95022dc5dd1a80290c8554ed75dbbe11259d75e",
  "nonce_hex": "9d6f4cf907ffcecea9e3ad3d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000403|2027-06-23T00:00:00Z|0332ca36c2087560fe3dbe3bea5ea9caf14e75ed44c0e1e66ecaccc33c45c12d",
  "ciphertext_b64": "ykeEQO83nCW14zqpE5aWV8IiTaPP7coxc14txXNHwOMNDvXrlbEKhHKNFyd53wFjS80mz9LxQ1V+GOJKVsK0aKW22PvcEsTpx3sZ1V+2In4Ye6KgM9zpdM3DLIxOmVhzaCx+Y2LNt8Lhu1tqvib83xYHMqNCbgXmw5N+EA1RWpb3dOUzbTOOmA6smFdhxF0SKHRPJqaTvyc2yK5pxG//Y8HjG3KOJVruwAtngZIs/DxCDal2xRKK213LMmGGXBsSlmCHV/Ez8PeMSTYOddIKIJDDrQvmOZHSwynTKM2/9jk3eSrdoSDOTX9STi3mKwZfvhl4zPB+2Gik/IxHX6sKMGJCfy3ZZyRT7yPcQbx7zlvTlXnCadNo8C7DlH7uycKdlf5PwaELxTvqJJ0Dpf9NRhZwXNQuhpRJFiUz20Zit8cIxX0yl+5xGr+tQQGHeANR8EPpWMhRMsX0jlTq861ghli4pGX+z3rQJGO8LE4bCzW2bx1jpojOkNn3JWr7jj+3hFBT257qkwWPPJv2J/rEgO24gnByfDEVZX56ww+sr3Wtcb9wUdw3oea1P5BTOF8jl5ZHFZH5ZdJmcVkFfzELW5xpGjU5rx3aZoz72q/3Tj0C9Xc5c7NueY2W1x1K7ma0yVGgpJQa2Vs7ovqI3XVglYrLU+EjBhComlG/TQC2RhG0v1FeWZtWLpFFhY7DrqeVl+HnQ13rw8MppFmCI9ueD8RLC6fN/N4KYzTcVmg+CMgnipHiAV2t5EFtau33ZIa9WXXxscIfb91OYdbkJp6zQ6C+KaNmXhVwytlcNJ2MErJAHOoQqjA3z5R96bmbSNyyO4PVPGP/ZbN5Jg3gJHf8t19b6IpikK9r6oDNnomfLsz/2d15IepnyY/93OzamFdxVA4ubjHCyzELwbBjwKZMDlqf5JAhdePU8ABBDeLI7QPsmMp0lF3JGkkpkkAygEifEVzThuDqQNl5qr44lWIIJSYW0b1cwBf0MALD8s2Q7K8bsUZfo8xPjeH5h8Twd8vxwdHgeyyLRCmXtgV2G5n4BdrV00cryLndNRHTp8jK8W8A9rOcaKKxE+6zmu6dHInFdrZx8BMEvzhmaPmB9AkUhwy+XYs/5bRi3EDWtWQ2BLVXCIplrZ5EJizObhWflC93slySe0Q3MptfFRLQ9X0K0g7E+E0hdZuWmMuj6vd2D2mi1zTZBK/5nItFxd1bXEYkU5/hu4A+jLn1JZ2ryymBBOvA171T1fxPXh7rEl1pmZMTwgC1y5Yzw4ZyoNYle0UBF7bcmm5Uts0XjSArtI9iMaV2r76kju4TRDhmyS+r4lBV+jfixUucPQILFI4jgcbRZuvJW2/70oAfF3VjwnuXHx5amCMhmhmQRX3xPMlCASkKLWj3x8tJ64SHpt71536o67Zfjcl6z/FxLwmfRF5QQPfAxf53bLuC4T9pr/hs3qbKhNN3IfXYQ7CK77Zc4v1GGASyuoT7y9WRYJ3p08skiLDVm+oOHJQkrTbVUulQAccJ7oaeRbuUGGfiWCAlRus6ad0lJTdiaHz3xC6LvbjZrZHhhVj0YArMBezsZNg2IuXfnje1sj1PtveOJihrDtf8yyvWsPumQlgX"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000403 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
