# [BBH-2026-1-001142] S1 High — Sealed (`HTR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `HathorNetwork/hathor-core` (`master (Nano Contracts / OCB)`, commit `4c66c73c42`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001142` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [HathorNetwork/hathor-core](https://github.com/HathorNetwork/hathor-core) |
| **Pinned Commit** | `4c66c73c428fd30fc354223f8f2ed316d6af311e` (`master (Nano Contracts / OCB)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:29Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `HTR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `079993154970b66112eccb7a0cb547ed486f8409952540b4078ee6f63193a40d` |
| **Plaintext Size** | `1357` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001142",
  "key_id": "HTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:29Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1357,
  "plaintext_sha256": "079993154970b66112eccb7a0cb547ed486f8409952540b4078ee6f63193a40d",
  "salt_hex": "35dca27728ba738ac0f790ac48368f790c356b44458635a6e67ffb3f5587e6eb",
  "nonce_hex": "71795a18dd60b29fe5bb6d17",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001142|2027-01-25T00:00:00Z|079993154970b66112eccb7a0cb547ed486f8409952540b4078ee6f63193a40d",
  "ciphertext_b64": "OYhl7diqZ7+WBFk8SOEr8fBXJeL5r2JZTp9l4Pt6sXy1EJ168l08m0ENlkRa1NFgtgNeeFTR/WU5wQFh8Pvg4RrPJf3/AGK4MogAQZf0jN36EqeSAsbVJ+21uGqrgkeGCODXZywm7eVtP+mKITJh/GDPg0VxX26Ce1BduLtDdHZEL3a8dm7OIXB47MNlszs0Yzksll/SXzWBgXBLC4TfrOKHQbb9u/xkYUI5GOrN/xierw/yf0iGInIV3mPkJ3voSRPc2aq/Y0J0B4NmMh4X0wjdnhVoCjI6XFCz/OKsynZYF05/HvAAHcg/1D6GelXDkov1WqJUn3ikBsxkgBglo1FG0gWZntfiaolJPTb37Em+ifGBOn9w5sarGBSK/hu4qxin4KEMZ2SQFeDHT50+wCT2aVB+0lbocMVk2TIgEHph+qpj6nRQJOHTlHzQwo3uP2HmdHAbtZnEevlAEDEmgJY3E2BU/VCixPJMryxJHzDC8ws8BHejcZFPoy6WEKiMHc2vxzMfdp8rwXZ2nqslHX5I1h3CIFW8879VxLowNVhmhxeqfXNPcgpbExQi0y8Gln7LU+lHn6mkXswsSK6kqeLOP7rPk7Q3BIkIFy3ZgWFfanRLXSLpktispnQwKeuIUyBxvNYJqK5+UxnKvY9ryEyxYFa6xRdat699mny+L2ST92m4eSUWpnsKKWWJZuWGyaqT1qu5omceEfLfBhtMOkqbM4MR87FErJaJal1B2zptSEKt3mpyFD0nT/3L1BVooIVsJoumIFr8F9uNFDdlNEgcSAkaQgUtC9RlWiTW2K0xlGob2n9dEdv8AKzUOHdgSwh+9sj20HWXDQIALIyRJ51eAmyCEC56BNCzUvzV1Vcsf7ZZ9uDVCyYOh/ZJLNTuzzDqAGzy6hqdWJjTRsDkz0WSx+dRlcyo6VMCV5Nnqq8cn66IgUEdotDa09AHvh4ZpGduHr88sSWVXYXsqjyCNBRiyfNi/IvZCTzVy0qL4Q64LGZ5T3Z5agg2l2mebSOiC206p4FcyglJ8Rgre5g54NQf6d8vEPoq/qWfm/7US6XvB6bUAt/+g48WORjfWkpCCCIcNabQe1uijFWZ6gD/fyJQkDweIFqkfIyLfW6TfoxuNohVZSNcJFQ8R1dQ0iyJI2M1z3nQnmNELKTIqZ0sBe1xf9aYjBIEzwZsbnWW+m8Bq7oVGmqNVVlneNTZaxGVpqupi4MJATxOX26sFKYYDt6ttzC87z9LMYe7WC1tPIxmSNagMbOAumglSyQKJ9RprBwIj7zubhK8wW9R7nBij7f1MaYpva4+8PmjHPbvTReQB9aLg/aUjrnonbXi/pdG/WUBMnG5oC5ITaB0p5jOTL09w5KyGF+WjvfaP1zpxGJL47MHBJivtbzwy5yC9MULex6MggXRpV6nINAO5I1864VCYArbeT43sxER4nDg4ijymDxxouS/hhbRvlmEfBjqyck9u7my6voDkT6vLdiOH86YmO+/5SXeEARjiNTeSf4kUm7fCGgmlSIaKD6AtemXZ8hkdp1KZhaTRCdcmD5milpozQ6vtCXK+FPXrIos1xP66VPKmj2jEFIsiOEbSIG1G3jgMHDE2Rw8EDkoX2AifAzzNpMD9swo5kKIOmgeMa+/NtHiyeKgtsLdPwcDzekhOl+C1VHZCaGaoQh0VMxNh+IFeGMgCFWCAo4RyVDYiX78sZ3Cnv45f5HuT8eZL/zNU2fccYNtgUrtawDeBZX0j+GPThMZsKiOAbSaXjQSKu6m8+Ws156yR9UtkFSCZVD5kqDkt6bBGOpccFvV9MdZnXZk0YCEZDlYW4jy1G4="
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001142 --key-hex <256-hex-char-HTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id HTR-2026 --key-hex <256-hex-char-HTR-2026-key> --write
```
