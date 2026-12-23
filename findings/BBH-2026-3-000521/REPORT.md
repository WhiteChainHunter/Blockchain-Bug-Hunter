# [BBH-2026-3-000521] S3 Low — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000521` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `8f6f49dac60f5d3ef8fa1d01c63f8fae91a4e3d1869e59352d79f07bd447582c` |
| **Plaintext Size** | `1351` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000521",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1351,
  "plaintext_sha256": "8f6f49dac60f5d3ef8fa1d01c63f8fae91a4e3d1869e59352d79f07bd447582c",
  "salt_hex": "35158360ed8dbee763380b708fef945ce1e6d5454ef4502380ad2c72bb126a77",
  "nonce_hex": "78b2d8dc8d136cedc4eab481",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000521|2027-06-23T00:00:00Z|8f6f49dac60f5d3ef8fa1d01c63f8fae91a4e3d1869e59352d79f07bd447582c",
  "ciphertext_b64": "6m5WJdPzYXHptSz7c4kfSHiHQu83uPCNo5vF9iOBwM28QMmfWdXBNDc70rNkI5oZLjEQqFhhn9YBN5USX2C+wXzdiNN+/uYTnAQ7Bact+w6fqXgLRkt+K6Ke4HNQOo504Dg9VUCWbUtiwosPiSHg0fGsJbZ+UD59e9oD8ON2KeKTU5HUWbymIoaMbI/QBC3wdygTECh1naGGL9XUM0orxRAS+I+f9q7tdtkFTgFG8aK47uZJyu5S2nK8laoD3CJi6CBw0WI8aLTEuvauU0ESVmL2VxVNw5TN5U2B8M1tNIleTvbp3QN03gcSY4YK5FkpapOZ5T3NYTs0AjGIGmK1f+BOa33VYlBLRHDHKL4bncBD3cCDI6xJP8a/o84uf35mTyzXb9ziXmpX5zUkpPRLTnD5y+mfUVacL77SqfyxhKxd1xc/nF/3IuaGMOSTu4s1+Ih6DP52KmMLTxG8mOFHCa6/PBlqxKOoc7WklWzVRb4AhptQcTmAz5y5ohUvvZrsDHTJKagv4N6TfpOSmYdt3rc9lDs4oIdYwlnsFTz0EWCKnpj9Ivnuv6tX8ootp3+nOICs8vV4RPzwrZEnmKOmTR5km/Lql80YOqCrjEwQayqETWLIxDKvHHVTHHEYsLz61X5mzUIHKRmFDfvmMZoDd7VZ8qhj/f1BiC8IdJ5gMJ2aJeReiEqZD2jq+48xhuwASpDvTGzujWjXJ+CAqR5Bv/UTu4bibxAq0hON1n2IR0K91sLssjDOSbhTHXC/oMRGNnVABXksI0YczsFzF6AbqnY+jLWpGxbqF9pMCgXopfY8a9p0jr4CkYtgZYMVjNZtX+CvRX/Lu9D87/fH+zvfNZKaDCpzSRT20j+gbs15J65VrHFMZ/B+ykqySNBY5AJvYht8Oruok7cxvOM8YuwUxtQEotNBpL2tNzvOiii/ZyUWhqAIYsXBU8zsOSLsP5aReCFOTjT/vd3bduzLp70//nkZvT2y9xjS+FpRmaIKGIPmgf5FlD98moIOrUiP8YFZ8PwzuRzm4ZT2WIHNHbtaTTgb3nPpQjTYTL8FYD+HNOmf5W5uXzlFZx9MghC0YdolVDsJC6IfUshWa57gdSxblmWeNx/TKrIfoHf5QxYS+JVXGiiXFIemBB0uw2SCK/5zVooCcWFBJ/MBO25DQ+afc1qfvkAWQrnAKU5C6OqYORYj18X7kOfC3rEUlwadWeof6va2sUmyCwwoK83SQT6PTE7OMBjkj4C0abIh7KeSJsVBM/1/Pn9SuiSJmRhOMXLq0OLZ/0f3V+NYq2JZMCYZjQRPCQpwPL7Or7Z9TN2wkeUXjDaYpny5MywGomaA2YF5BpzkwMsusL8Jo6AMoIDR0EYjtm83jV+KLFT4Hbirm6pTNFxyENkndUes/khAjqf5+kY58vs+gJOZzctEt+HbXl0RDFZ0hhHB+vM6WKjAlrxcnhtX025LWtsefHp8xLNDgv0A48ShVcoiMs2UelnnH9pjoKNfnww9dGINhWg5wtbIdxxK8Ho6NSbckeEfvxLujYo4Qy6U6adsP3rsN1qyragL3AIrzU8Mkge7YFGupR66KqXsBUvZ/put1+4ohrXK8NNjzuNJqJFQdCHh31w4LY7IqiDUuIuu7hRTgcm4zZBff6Jk1d21b2dAyY7pkf/uQ0TsWXuNZCsY7mNB5Vx/oxBPrDx+wWuymujZqCNA+8jxl4WUVbtLkVHhykeLLl0bBSbQKxjui8eBrxyuuPnrynKy9NELqoLkzorkvJ/iO0RObA4zM8w14JSdzRcblXrQep1uwbNWqhp1fQgoF7BHg3d/rShP6WM="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000521 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
