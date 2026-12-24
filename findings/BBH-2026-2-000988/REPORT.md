# [BBH-2026-2-000988] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000988` |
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
| **Plaintext Commitment (`SHA-256`)** | `4eb311675c029c26ce41722286b75d33a585fa143650045f9fc24e5477155947` |
| **Plaintext Size** | `1224` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000988",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1224,
  "plaintext_sha256": "4eb311675c029c26ce41722286b75d33a585fa143650045f9fc24e5477155947",
  "salt_hex": "70ea4ef51cfbe13831f8e811ff96f73f0fa15076d8342112d8a7ad490bd222e8",
  "nonce_hex": "1dbd17cb8ea761f3df7c74e7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000988|2027-01-24T00:00:00Z|4eb311675c029c26ce41722286b75d33a585fa143650045f9fc24e5477155947",
  "ciphertext_b64": "9ku7XElAVdJ/PMd5O7OGKYSDvxwBWwJMxpSQDdkrfnSXvO1R3alKazvoMMed//+oqw+4R/L8UXsw6FkHE8ZW0GX1AgwnEM4ApxHSVaSl2Z7ouDloC/NM6+oUpyn0zwBsZa2gbiMEwKWPuj+xDmc4kImKd56jktiDaHLsUV9P7Lmywf4I2kKayhMyWMW6ZT9Memphmay3QgvFtW4aiCuRlo32qrPgr7KCUDjF1h6zcFbr16savqUioghFAsgjzpZZjhzvYJ00qu038wS7pHPtNvUOVLV7e0/CFzZIiHomydbyXStFyS+UBLb0BGEK+IXGXqYsQO2lvn78UR4n7Mp+IHBt8ayU0X7b0SkZTzYflZjxEO+7Ml7ZySSxMOjnZklDUlD/GVzseB8xKX1q5TuBVRJBm8GwDB43npbAA9sE02gM3ke9Qnb2atTgAdLAmg0UVzpPJk1DOwKUHjULq7+oFxuG3mNwLtv+yPbvamBSQA8rMZMjjn23O7iYxwa+tJRiZQouIBc+ReWITCVoFzxft1taQN1RvF3kL6tpVg7/813uzK9/4XtmcMIHIYFrxN8kjKiYSf3VtzGtnLHDrGd6wm/FmK98WYbe4UCjMrwqhpjOG3jKB0Hgfzmhiiv1RCRX2jBpN6NUpb42HPrMJV6B1klfQGjHjuLzxH0HIkpXAdwVGDjILPckVSxGV9yJJGIJnQfBqgyE4fg0ovCu3Fv+80BTnP0I/GyDIRTiYXcxTCuJw22sRrFWP96nYjaNBuV1+otYMBMOsBA9gs1gFB3UUVFiLXCujfbjYiWiYr98ITjbuM8zc0IqRrntnIQtkIFvT14gwEdGmdEIn6eCiRc5vIMkmykBlDQCYLRhM+BhdljEq1thrbzugukdMimvqcV+k6tMciVcxrJmpAZc58t9+GoqLT+3k0955j5zA3gPV7L74NaMxDnlVlERw58gjP7KFxX+6DUEFKDgB0j4f6bOtm3LfF0LlkNwxt3TKFeP8XbkmmCuIRBww938ZvIw85d3SV1hMOHUiExhTLJKh7Rt68DE5fohVPHy0BTn1Rk9sMuXFX65LkktyqfZRD8H6GWsNQ14dmc464Ya+NetsxUWXAtSvypE5k6XoekmTLSHr4Y0ensDwwNGoULDcDC8rOtTgg782NouagNwhiRc9f8V8w4FYbN0OrYn7S/ftI/exqWRp2LG7W9jU9gh29aoTpAOBm0epTbUezSQMvleV8v5CVZoq6rHSR6AbLVx/uPLbdy2sgtj+F7gHv3sFn9UZuVyzq6O6j4fGuZw3BhxZwjmQPKr3CEA0ZDTFCGZJg3DUxpfHk0jc2PnCfK1NG1kA8H+17J2mWvmQsGn3ghtmQ22EG7TP/gPQjOpJQFdBA4YhkIj9V0O8F+35HbVk++7y8MJkERj2n61oR45eOLKaEXu13bgcFGe/hLo4g6VELTyHmHj2M3q9ITVYpsQ9Ux/QbxLOaxvDQod/2fFWaPvUFTV/C/QqUNEfA9qtFCvb+yiNbE4NYfykc7d81S2fZGyJnNXm1oaG6pG+HngZd2Ygye/Jr0O6GwJ+cKPsrpbOZmSEQ2n+51mefZvtw5zF69OBYS9LhY0qEvvp30Eh22rX9kO/DOx+kbh2+aBnPRIvc06wR90ZFnWL8lDvQ=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000988 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
