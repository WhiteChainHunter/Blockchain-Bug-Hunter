# [BBH-2026-2-001057] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001057` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [zecnero/zecnerod](https://gitlab.com/zecnero/zecnerod) |
| **Pinned Commit** | `555283537f451f742ba244f65ff5292735c238c2` (`mainnet-v1.0.2`) |
| **Embargo Window** | 21 days (extended by maintainer request; Sealed `2026-12-28T02:58:38Z` -> Scheduled Unlock `2027-01-15`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md security email |
| **Current Status** | `acknowledged` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ZMR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `104cff70a9b51dc663afebb74f0c10126569d3382fbe5c878b6aaf48cc413f2b` |
| **Plaintext Size** | `1405` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001057",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1405,
  "plaintext_sha256": "104cff70a9b51dc663afebb74f0c10126569d3382fbe5c878b6aaf48cc413f2b",
  "salt_hex": "fd5cb7428c8e422b7aba704ac27ebf9467586c0c331f17718f837654f9b98fa7",
  "nonce_hex": "6f00c6cd4a25ff2951c8bad4",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001057|2027-01-15T00:00:00Z|104cff70a9b51dc663afebb74f0c10126569d3382fbe5c878b6aaf48cc413f2b",
  "ciphertext_b64": "UuRE3Bmrdb9ChrCHlwYqKe7zWd15fNkypS0TFdWmxDChe4ppFH+oSRZzYFQMJS52Zopqb+u2nyFoIP6onyL8bzZ7DXmhKPo0XJaWBDdA07IZSF0T3SP1oVbRw2S3eTqGdpdYXitLO4s6KxqGimXEDFbHlVpLVSVNoUhRn0WvfAQ3UqknNBy7B8f1aVv7riAgEASqcEitw5Fwr6vc2fiEbozCF+kEy3W/+wKz4Gqqt5aHL4ERW6sLL678Ipb7JjxzSEuOuugRc6DCiSDXTkg4YTRGclyxUxmrD2MhOBgNeHY39HTB0AOQ9oz7qII1+SEGt0iZ8m+PEtC0ZONSc9iFL89BTU+8135cQNBB4GhX01ffRUjoq5NrAiExYI+NC3kvmgbf871Xta+3H5Z5U55TTXi7XnlJBI+DRfOD/8SLjmaxbztdQkfCAOMZy3B0CiiCIM34sIIIaNUaj0QbNjDBt1j6Wx2KiKQTtrwUe05d7hIc6YDw0Z7tseaQM2oNQG3CN4w1rppILdrc259OJ6tDSIBszX4jLDXdgEAzMHaQ+8Ct00T+01XCUl6VCBvifIlucz4JzOBI0Eqm976dao4LM3AHYsyoRwCmgdBb7rbM5CXnz6lIYTAcpw3Clo9g3DnKSv5TAgMvVfGrS8+AMz9VSQu7KSKQDb539Iv8CG+YHYjc8/mQ7lwQwtlMENetLQxlPGSFCWs0yqt1R7SZuRj+HvgRsNPuQkhohFi2xG57GiRlzxgZx2q0gZo4lM+/yXGUge8Dz4oH8ih3Jd4Nw1ECaDBrw041QIvGOM4JBlLHqDlkPvWePpyJMvSZ2R5oDDzU4HGHTSGvuFXsVvEErbTdG/HqwzY3aHLe79CiQRV3xt9EybNJTwfGxgOZAPqJVVVOAvVrpHYsMKGzIGONPWiYJKtE2egpgcKiu44QVnV2chtYHihxyYz6ciiUGJ4i8xjGdNILcDDJc3blWKucn5c2zNTwMJiDgtNZjQ+t2onOCHu+xEtFamHtwH04Gd6+1zISdmUaVDmlSwnmkYEtgpqUb1x3fB/5aTBGKboMwC3Yem8RelidWe4pmKNTRLRfYDQvkSMi4vm3Hd48FScwCaw1pldmR1bLKdKOsmwtF2ICFetqtanQyFfbKgBo0dOtqXN7XnHDHHOAg4zbGBks+yhP645yYyDehh4JhV40EKt6U/8MLcA/M4xvnz70DL5R1tZTkcqDpoV3OMxtjdyVYBYv2fAFk4c947fZ8hQmUbV+wjvsLi+3wbcMlPIUSKzTg895ziYd6o1vpO9jLGlj1pw5/by+1Cw72TDGDBtSo74uaCYTkqPsVRwOAuI3sm4EJcbf4dRE2JJodBhyiJW2oxnYqDh7CPad9G08ptmbNNw+009Lcm//Cd54W+fr2qhVFpmbjVM/s/lZGSEYtNyzLnZXao+BDB4ZiG2MT1/sxqKFKGJ55GcVMaNkP3/wxR+0mlJjGYSZHBLXOMCqvPNyZJK1BD6e8QuuoMxG6NU7VHR9T4jY5W3ZU3ucE4m3ud0Ygh/Gk7FnbUvWRzBmG34AHPsDSwPhoL/UEjDowQR5Vm+Wn0/LFAyStZ0X05944fEc8HI/wvVXCJtA0ckHCiiBLCr0mm1/ExSbHpR6mUuzENT0xjCNWpyHv4WheJA3FpdWdIFqfAmgHHdlAimEXTWJ9RVXkijw/4wuqcgn8CerOu/65677ajSF5uKBL30Mo7NRY3mQ1zYY9sBOHoULBoCBQB6pvVZKIdY7dKVGRHwSL6ga8fbcIrfLUHBMKtHla/pjW8jaUxUb7mOpN8R/O80yT5JUlmshz2aIRtpHfUwpRtt4N27jll7Qakbew2QCB76nW/SrxYo/yrSk66aXwDjsdUxvkGIsJpCxvPp8WN/lwdg="
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001057 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```
