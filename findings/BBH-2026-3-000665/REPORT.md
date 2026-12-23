# [BBH-2026-3-000665] S3 Low — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000665` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `4011c0c4653a242c8bc6474e63500920cddd9d2636b4ab2e457459d654d8d82f` |
| **Plaintext Size** | `1379` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000665",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1379,
  "plaintext_sha256": "4011c0c4653a242c8bc6474e63500920cddd9d2636b4ab2e457459d654d8d82f",
  "salt_hex": "464a50dde88be3f13c30deb187ae69a5e2a63155b38cf86319063ca6f812d248",
  "nonce_hex": "821310368d3cfc117770339d",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000665|2027-06-23T00:00:00Z|4011c0c4653a242c8bc6474e63500920cddd9d2636b4ab2e457459d654d8d82f",
  "ciphertext_b64": "ZzjTe6+bNS+tJYuU0Qz2L07aJVEbpauboPx3IszvbQjwKI8EZtM7hpZD4jgo6vKKVI3tKrpJip24MFUI1KHKt16PzgUfzcGjAq6c0FnUjj5UvlLVczwe4kfrnUMp5ASPzKB38g9yoYwoD4MQ51NkEbDUIubxvfuwAYp6joRzoojt9zKjapvVGzS5GjOreNY+/Ob7LQ6fRGwqs8ARUIUd20z+hiHaJjFZtnWo90Q0luKn28sAAIsFvAaDB3UHfWNpjUVZDolhp5gF68VW0m3dmOIYDkFD0GMCyXHkPVM3y5NdOHLtd/r48l5kiJYGCWzAHCv3wDvVfC0dcBIqilebe3YAqUA4U6J9BBuz/QK5sNihcgA+KceQ1x/ApRiSZxvOJO5sf/xItjOk/ETktVqt9/c3n7Z5p2aiCQb/zWfZs/C6XtUyPVdLS3YVSYAwfXmgWaLuL2M3wML4g3y4RHAt+jZeXIoZaWgjM+jkoDpQKH7CVLrqMUPbP0tksKQ3eVapi3pn1eEXFqxFEKpk8pzH5WUF6zsjaszeJEpKFmrpgEtxHvc5abwpNwwm/UWFkIm1yKZr5W33Yx/56ZYikiqDERM9QeCPSmvqsYq5T+zKzKleQpH4kQ2p66JSmUaCS7d9KKzd7hHQXKW4QNyWK4sWpmbnqeAR7Y3kkf8nnxsitnf5QmZkkggaBPVSvPvFU6PsA7tABPyQP7onc/GAaZuMY9skX28hy5tzugu/+O+AC3R2UhfEuulyN1DSat7RFS3idyeUY4yAcMuGbGHnGxEy9SPAM67agfIyyTc02S5sl1Pdg/I8KXVtuVnSrz4ocmPWkIqPRrQ8P96Mt2oKFQbNDG2zVtN61/sbUBxPZD4/eaCo0eppN2254HyK+oQQCyWdWR4pOy9YIoMzyFrvPh82B2reb0mYb+XIw58DFs/qwyp4sZXHkaRnPj8t5IZjr3x6kbyFSRetTTQDO3AQqRclCxjHLsLBXE9w3boLj3n6b0qJDJciDOtxyEbe99YtG5Cd0ZsL+QELIf1cBUdbyp0/XKkHAkY5jomVzPw6Qq4AsQ6s7lSgprybQvgmSRsyDg4xtmKTA6uajZ+ilmKNMNmO9ki0YihoiqSTwqqdz+iI1kZmXY/dvY+a+ZakVsUufMaNJtP0qEuRA1AL237ZrHX8klqNxirkzNtMHeboYx+Ll+apPH0Bp74Pb9l6TJ43thG09B8jKLfuY/h6lQi8LubbH/SRNn9acNxmSovUY1ZcWQLDrzx+nRuFeTUdeWGotAX0CeLXPIqg7n9u0jG30FYQMTHWMrWChpw7L2kXdfE92iuoxZjlRlk37IlI65lOlQJA99v324jkUs+PrhD1+xC5ETZTI4CJfBTyfyF+o93XhVVgN3G4OtwlLmG+6fkHsEhtvMRvymKZCfsex/5nbdpgfDDlT+3LnYBqI8XoMLRt0dSRNF9R6NoH+SnMB1ttNqtyqaszdADMbsVQo6uG9MviSpM9sCo/2hqH8k5rv8r+sa6l7Tvpg6kM7bfVfUIagLpDGcVTu2rM52I48SgswXhQiPRXR8Xhn6FmOaWAMgSUamyvkIxgvFOmZ35EoHj+/GCMam8chX64IXdjxWM4e2PnJFhLlw66jkGEkd0ovubQ9odJ4DqIJ/375ySoB9ZeCe5PathHO/W8SvprTz7pSHL+rMkF7PvAC1g9wn66qkN0Mt5aZmA8eUqrfNpuoVz4jCwY08mX9RYAdnNfqggB1FJv9OdrWO+0UuAa3UqdAus08MVpxXk0NbDxx/3x3tTfgbiepFlC0MuVtLo/kb4nb4L+SuF9BnUYXOISvrnngXQ7weGpxV4JkgduKYOvZ0ertcH6lPLO"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000665 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
