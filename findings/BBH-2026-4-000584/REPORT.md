# [BBH-2026-4-000584] S4 Info — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000584` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b5400fc508a2a7a8c1a780bf60cc13e08d28b22dfcf3e06d13751ed2737256b0` |
| **Plaintext Size** | `1154` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000584",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1154,
  "plaintext_sha256": "b5400fc508a2a7a8c1a780bf60cc13e08d28b22dfcf3e06d13751ed2737256b0",
  "salt_hex": "7813b9c1d1a7b8595ec14d68249b3b4a3dd439e1cae0903d906a9408ea1ccfb7",
  "nonce_hex": "b1d339e2a82be7ce55bdbab9",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000584|2027-06-23T00:00:00Z|b5400fc508a2a7a8c1a780bf60cc13e08d28b22dfcf3e06d13751ed2737256b0",
  "ciphertext_b64": "jdQXBS6+6PYPuMCm3BZmVQqU1zpz0vS6AXbUmc+xu80rUYmyvF5C3XWb8r+mCQ6ZIb9a3MPTCV12Ji6uGYzUM2HtxHf7K8A6eie2ehH+qgbDxQd7Eq/6mH/wQ4Hto0GoRLYuoz+JsmUBvBnhY0NBWE6QkDEj7K1uELLnX2O167kO/LiijrNZkaCsmpw4gzf5s3oWRIZesEgd39ze8I7eWy734PY1rKeQGz4Ki15gfPUyD7De6AyazQeIpruKFXmNOGkhoDJWbxjfYBSjZvhrmimqI6G12fr3pKELjtd60Icp/lDUFjlAx57l9wD+7JNtcv1T2LGOsQ3L/FVvE/qp4pQ7XQ+XTuhfSGrGZ++GbmaQsZmhepIwcp0V0gutZk2HZOmw0bu4dS2dDNBvKI4gnLUOznGY5f/WFWYXe39Z2K2NOmlXpm/kpfUCDg/mrXU6qIjA6G1OMAD1mWVOP631xeQ2DpFZN2SOcA095l1pdTp42jwXw+2TG9oLrqnsTy52An7/EGfQibTgDcciPqNAR+nHF3uix0fjRez/fkzHCHattZTIKbim0dcXxRLyIsFqhV2zz9bzx9UHe+tdsoXBSC+6essJx5clinIbeQhJPd8cUAFiYCxCm2OuinqlG/Hz7oxONyIq4Y7x+ZlQPZZVFpzpN3GEGsWa4QMHIbWtvWhC3QNeb6OSrxBXgbESLDGfmUTpPvVuRN2MJzfRa9QjzztYpirGW3a50T64L3rSktzS+5a42vUcUMETzLV4FNZFFCZOVm2abh7FmUtFPWZBegcO2SD0QhvMAVspBmvWCm80sKwIhfAi3ok1oloaL6i7ci0YaetAnVVtDkCat3C+j4O0nhljN6zfinWcbhGksE01VDWg811kFI155H0M7teORff0g+9iAwxBpnza3LVwmFzeThDyJTBLAYqRGtj54g1jEwy8me77IuOw3CCGsp9ZyTkKCdbHJ0e67RLMpJEDCrDHvb+/etbQwYm7oDh8s9wr7uZdxhaL+a8j9uxQDZg7TpkguayqFBqps7MBon8rXNfNJemtLCT3oChy3gHvLIwIujOPhvVqO2NhkNqRoUWOkUMaFms7hOUDmbsKyEfPzYHEdev9yFQT1TA9PXWS+2TrlUg8opniQLmy+XnwtU4kzkECy/f6bSvEIsg0UTKOS2auUIlT+j4OF2o99y8Dm9fs4m8h9Ta0IDhwvbZsFxb56+8zLSWvOQzliTphk82n34JJ7ubSmmw3QwUJ/Z0476KbVz+V2MfCU8xSJ1VC3irBdG+QZcs4id3Ynx+XmbhAJ5l/GK0UVzqU61ib/eWzTYfNDX/XJYg7no17ZZTFq3IkaS9VQgW7LfMWeqn49F75RK8ow3B5Hn5/6RQeg/jXvvXEUfQ0UQZuGOafT4yrjiKtVZVMtHPpl8jqGo3ivQnMtjev3uWu0vhswXZ8N6IWb4iIJ+ZTzuK/MVRAJOrSkzzJ8B+bwY34rbRKN/YbW0OmViCsCh87YwZNOoHJQ2Eh25htRFaJDRgNSFjuNDPWi3qd7/cxLlgdt5gJWnbezhyO8Myp"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000584 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
