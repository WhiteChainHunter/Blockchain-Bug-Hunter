# [BBH-2026-2-000989] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000989` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nexa/nexa](https://gitlab.com/nexa/nexa) |
| **Pinned Commit** | `da0262d4297a7c10595e985b4e7c4f7ba0178f3e` (`dev (tailstorm-k40)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md channel (pending send) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEXA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e207d85f4954a6b5375d93eb3d0c81e62859afc3832e107e84cdf50cba465d71` |
| **Plaintext Size** | `1359` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000989",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1359,
  "plaintext_sha256": "e207d85f4954a6b5375d93eb3d0c81e62859afc3832e107e84cdf50cba465d71",
  "salt_hex": "12fa4d90040753a77ed0993d583607c43ca724135949d383a7c15754addb234f",
  "nonce_hex": "d3e1c9b2b2f871be3a95eed6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000989|2027-01-24T00:00:00Z|e207d85f4954a6b5375d93eb3d0c81e62859afc3832e107e84cdf50cba465d71",
  "ciphertext_b64": "CgpZNnghhgIjSQ9dCFSFwGg4XegJMDZ3jK09iIN5stHD4WKyG+WNaFA31FO3fOMWpMgBd1cQWcvF3LWK/BTFStdROCKbQOIOliqvMjVuMfV2wRC6wiXmTFtDNdLHR1w3pnDSaIlmFwYJ8NyBZ8OVGH//NARZiSDEbN/DVr0YayAZUBLGXlza2hGS5z/dl1Cf2rKifbA91lEoUCGBso2Svwg1US7/KWTB14m5+rfnwdmug5CLDxR+WjcZwCpiugD319NosLBDIrVKKadLKFMh9El5fP0WNuHw9EVOveOO3vPY2gxctp20PDhzrFPhXh+5bmv7PO+xYEwhAm9JUImBXIdLV1+pDmOZOUh/2f1ZoApqdlEz4OYj2fJTbS7FGDKxz6cWS4tUanW8ZDgb/w3CefhH8m1AZrqqQjPnTMP9KTeSqu8naf7X0uRhqXWfatWmskIh5FeHqFyb4CRfwgLdbEfeO/p2y0YW0Lebq+nnabYqCU/hvMTsbnE/lvOth5FMWZZWe1WKkzwbD/hxEXm31u718LA0MjrG7pCm5+g6xtLE3HUHAPo/5SX+Vl6P4Xl9+wiORSwDn7lKYCO2W3Df71Gzx7fS0Ck5SePXU7TStC4hTS+LTjpJquEaOz21tpmCvLhmegh4ft1pjDe8vDVBh+sa/D8i4/olvgpD+ATOu0QJ+l61MGY9pNg58kowQVN7/KwF0xojcryb/k95gHlVHfvP6l3Uz9vZvNxC9eDx7zyIniIDZaCLTZ3NXjcNf04RtR5xNRj0HzYg08cwmzv1yQldSJhwEvMeKug+arJ79wRTOBJoMATXsTZWn6C67800fHh2aeBzUZ8WqMyxvTwJMm9CQV1SAL/irdbiMfQJaEroDbbY9PvzWbox8hIpU9WXHUht4Z003Vv/+XLMUblVS7lBlUDlBQ3WKvzmdJyxU5DHRmn5s1dH0pp2t70EFE8uMBhImvSb8oYKWGa0UxP73A5egHxaP2mJf4VMTPkSB/gpMmrceORIXAROaAfv4VjXCacrUn+vIXXj+RK0f93QqqGFnZg9KW4b8/RNQGp10Q58A09UsRiatwgZI25L4QtdNkbfyk/88fSpNqpbg9eIUvkbKz4JaQ4YupE3lSzlSzX7FM6qbzUSHOs2zmWKrauZJ0pODoLYCUvtnIW86+hL86VLuOteRqFo8UqaEsZM8uTFsNm2tUkEedhhlMG1de0W51gR366FO5xeAW59zaMDSgdUwdgUxBTthhKEVUj19rOHc9tGTbIKfYZZ+vvssQGlVDX1l26gW+tU/YVXIiAYkVlYHWUrJYvreWbxkIyf17wQf9mqF0WeDbkhd38nFEQzA1i+ib2j63CE8cCw7gkeyY5Odkt/1gFK9/gAeDYPrPpO7jtPEX/qOlljyJS0uftRPSggjkITWnWOr6CjH9xQ4Q7vUebjyVZtvzPGjyEvEzqNO/O5uPQGk1H/2CfKOGtQlsN8qqzCj3DgkxWKz7/19gumOsQBcrKlDZ/+1aHWj2rk1MW/fmlPjzkrN4V5x0IG9vzKHt0qulgUZMrRkJ6qhHdSFzN2XFzENhFp+q9IMXQ+wsJrajVA01rihJ+NAThXePzLW6LEMdwnxFIDz9khESoDMLfx5q+G93dnvmvXvepOP0vsBaXWI5PCeGivH5I4Vt1ofeYltRv9KgKW3lkea+ZEXmVcsxt3uNaKlf/b3AY8ZVTlfEeg+rlEZUEtdqKeuMXLmJzFOHH7P6XCVFX31tkI6m3B5ISxlKD9kcxIZOrrZwtYRbvv8lAt4lpkNwPDeaeUH4DNiVPid3L5Gs96skWfB7aTaq1Y+HfekUKBfQ=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000989 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
