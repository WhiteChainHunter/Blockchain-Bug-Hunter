# [BBH-2026-3-000630] S3 Low — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000630` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0158416895b429fc37e0065939dab350365ea018da3183c1d599268cfb85c1e6` |
| **Plaintext Size** | `1439` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000630",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1439,
  "plaintext_sha256": "0158416895b429fc37e0065939dab350365ea018da3183c1d599268cfb85c1e6",
  "salt_hex": "66ec131e9b96f6ad578c8686d18654493cd0326303ef8283512e9429d8f416c6",
  "nonce_hex": "2ff0ecc8de47f1b0d5220d0e",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000630|2027-06-23T00:00:00Z|0158416895b429fc37e0065939dab350365ea018da3183c1d599268cfb85c1e6",
  "ciphertext_b64": "oDsiOL9SaUYLXRqBvO+Cl5fjq6m6qrOMaVQRXA7j0E4RdobqeqF6PnONZcbl4FqhKjfi/5QSdI54HPeljlQCRWVh92aJuh6gXu7+KwSqu4HzJvHfwHE3JYUAXR7Uec14il+hdk1oz/kzgfjST4RwaTdaVGf91mb7IPOvVBrnnPdjbaFq0lWo5Yhek46tMKFuCaaqRSfUg+qnODlBq9QRB5j5XSpugcQEnlYU23JkK3WBjZWK8rMlvMinRDzdNVlYSCM2OUUuFTntZpuo2zcVJuN7dll+DmtJBlnhD9CD0tIvYYfKp7IAjpuExsqHpRTGpdug+IVGR6Ad85Iry0zAOInj28I63Rz/ACUhQXIEGGXP4EazwPXv/5up6ChR3zvbiVJtJk4TijKnnLUv+6FHKT3XYeKtqiBiMTojzhiue9pGKJHPPE2tq9PdIWJiytWRURo2NgniwhWED4fDLp/if2tp6WUerkXpdkNuQBoVaISKeECBFyOn5+Qq25ynA4QjMT+j6IEk1pssBARGQC5caYGdOijsIHgh0hl45g0E9uYP/ggBPfOSAcsekEU+s+/+GivHwNVMagEqMFzMkGGR5uq5cSX6W6BZ/try0cUtFNT1Z4PPmTllR5chvE8x10YNiupnuRQTiH0dx5R0oRg3dw+hd0ZnzqK9OPy30wHBpq8pJtRLprxn9zv+TjgbQXbXBCiGnoDyhezLqUQCJE/ZPNlLcFCQxLY/rfiR6Umyrw97dCET3TnnfdH+oGjgftRAJbFuIMm884+JJb8NgkAPoSazYx7BumP0BHaKQJYCgLEXs+dyfRnQkkm5RFqyU06PEHvxu9S5P+d2WR1PUAXCnpr2IrhX+DyyKyegtr20B+Tc616yf/+jWB6K5SiZ/1KJOoCCbU+syUpVFfMO5m2iQbAIlh+XPX/+zzcME/PDmop5yY96AvVuCq8ZHY2KZBZqQpXTUJFFwrysYDJWZ1xDOK63B/mFZ1kAjUxx3eczGY18V6MNnj6BRVxi7dCUtiKCOW/8T5MRdIlyqoygIL+U3bqKt9aA/CrHCN04B4UBOme2R/ZZ6mb9V3cmdaKInxkUeKxRLvjmqI7TsgtOiDxRkBNTwpHSMGTplr8+a+SptuBgfzc6IyCj0D6g7STXP7I5upgcBe9zjhE3kHpOVjU8IaztUlMDgo+cy7WuPh/XdYKEQFtW1luhUMj0WhB0yUGZmppxNyA3yMRGYannJy3vlqG5CBAbdUt1ijLeXwhR/4hH6D0/hqHBBJfBK1Ss/s16lhgiO9oNM10z0tkMns9EXy4I0obeet7IX++F0a37oujzxPD7jXhNOMpr5qvAf2ybY39GysXQ2Ll86ydLjkUm9fbDIRKiPdb04vsaLKFlIP3pDWSNiv2A4QEcNvHghutsloHB5YsyiRMFcPsnPmGcaeohD4ipb065x/XQpAodEQSmus0C4Aak6csoFBMjlYDglzqkKFo10V0zcAtWV9lZ4YOf1XbAxnIT+490tqZv3XX/1ICkCOHiR6BzrM9UlPgM+DYc4XNyM2hH7K+rJTasJB+3cWXSiB2exinwzOJQDmHJUPRpyB/esKyN7rNTh/OI8nNxIgtJRAyh7qHkUY/wlHf8yRYpCfEVaW6t5NaMCdNgYbR1xKaRUr92lFMXWWs2FWztS8wjh7Vb9y9n73s6MNndsr1aNJ14+/2kGfKBFBrxmRReXeJKoazPXRBngQNL+9BdAe8CCFp6DXHj1KoRBwujq2/EoXAVIKE9pyFj/EJshWU63BMad5LO57HuavgZdiA6FIATEfLRZnTl6sRJL5cSibXzAO29iSqCa3L+mNlFwXnNV+tSAsgdDJ3AfQDzW1wHzEG6ue+XpGH5NAIqFjo1VdufSf2FpQKIBnBIB2qKSI13d1jNMlg0NUEMCAVnhCs9MIb24IjBHrpzztMc"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000630 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
