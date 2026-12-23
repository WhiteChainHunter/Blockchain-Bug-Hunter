# [BBH-2026-2-000400] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000400` |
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
| **Plaintext Commitment (`SHA-256`)** | `f1bcd8fde0782dd0e0bdaed09c14adf41f366fb500a86bbb488f3368efdc2b50` |
| **Plaintext Size** | `1450` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000400",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1450,
  "plaintext_sha256": "f1bcd8fde0782dd0e0bdaed09c14adf41f366fb500a86bbb488f3368efdc2b50",
  "salt_hex": "4c9a1c8a2a86db8a92b85b61d48118c3e5930c53717b9bd873c89961a405d597",
  "nonce_hex": "d72f1f22ed18a4e076a818b9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000400|2027-06-23T00:00:00Z|f1bcd8fde0782dd0e0bdaed09c14adf41f366fb500a86bbb488f3368efdc2b50",
  "ciphertext_b64": "FO9Qlk0hHi8YSt2SFCukJSdAOul1A1i2Wf2XA0BU6GqcWlnzkIP3gkkCCf3jFf6oRbr0NcCGPvBmNrdmWeazDzrbLGa4Fw1WBzURIHv21O3lYe1+FgxmnQzU6WdMETy0MsUIiAld7WIVyKteCrtPqKSJaIwYt3bPTeLRY3LvqOl0GNF6hUk3g9GJw4XpYyeMWSil8lBrX/d+W5mOUZbQ0JC5BeHNS70UEkEuWz4k8e+NuABe7XsiKLwk/v3dCtQvD+IoJlDdvDf4xDlB/hRITVGiM2QeuaaMwakNNXgBHQoeCiqmpu+Q2Ws+czNLoyo+nqzSTOJ1Idhmv/ZEPQ9lFOuvBJcsBPvPW2ndp4tW6AgeQ8H+bZbflA/9Ya1Fg/wWeCXWzQMpsiRnpYhZscBEQowgmnUcQ26+h7i/6fiTGWu8KaaKz3LgOIEbQoV7yU4cQm9yFvYk/hWuyB1BOxn9vKHnhDJfwG6PtOQMh4tKCQefI6KiQc41/fbXk4TSToEGfffa3BqmeTh69PxxvqNpfUYZNAQplsfBK58QqUHJHskt+mH92TPa+zJoE5i99D5qwGmGtvQ5vTdhxSLmqlVz9p+lTOsJLCXVvyFba9ufdctyYECdBkcBnCKHkRyHLhobNFV29zkumELdjb0hH4VuXYRGbfOyQ9VPVSMNS5t5QtA8ZMLsGlowff6u+ENsxCTu8REdXaca2jCu7VK+CSnQXK0KPooZK8+4OHXDflzZ5yle0Oi7WsgKJR9XLAYUNFngyjReQat/o8hGZmSm2wUjn9g5sbNoNEDaJqFgSLJ25zcsFt2yEHaRWX9MjIJ8qxlGR6Jjetxd6AtxAPy4QrqA5ubP7dmySIVmg0ExlQGlmTynbgvJa1JtJ/06HtYFwg4PZmLH1SF2v6Vjazx6xF9BuqYU3IWLOxunEoJLxQ0zAuDCuit9wkwDZi9TeMB8/3Go0rspQzxXEeliV1zSLwOisF4QAZARTwKFMM5CMgBC/OF2eyK40DXXROS5v08t0W3vyT55HB/xBL84Q31QY1uPs5qfccD0eo86zkOO+WKM8vMoWSZbmFh8kZboPQyDmkpcunVj5RdrFZol/4IdC13BQyB0UqLt/RI9n6fRbaGqT8UHCsaqoTZDhPB6kJO0tQ7k8FqsR+mdsroVjFQZU21zkGAoOhebASBfVNBpiaA2MuJK+Gga4ie+l2ov3I0VWenBLWJPQ3rU0jrlYiEMznRpBFNYpAY1XtyMc+jqBJF8nSgg14Gf8I2T+kgBTnVgyOQmncn+A54DO4tjNAqiZoecrAw+KpwNtmZXkgTz4NFKb+nJm/Dk4SpMHZvosoJxDKzi/XgemP6Ymo5vSWkUyXO609AFfs5DMdGbRpDVdgwkirk+VpOOlT/WzxTWLexPrLmCdYgDkT6STymb65I+y2bCGHBaWcRJgFf41Zoe9UQfCz7bRxh5fC8dybZudpWSftodbaXeTPrjrmdXgZwZ4qagS/xxBXePI6DzGFfgAllvGfnGH5+IOamKRapgQpLHHkeDhdbRFDt8NpJ6fRWYZZADsfDiAOzI9WWl2ZUaTJowpb5Qy1jxgBafNczhWwsgiSC8jRlcsvjtpQoa6Bnjp6bYxsyO1L11r15v/Rx/xpH41BMEKV43Y40tZF0IaA53gyre06xF950cQxLh+/aQTQMo0tWUCdqWvL8jv8DlGR42GYMT6UW1UH9IlGvVOePCE+TCArGoBmbBTV2t5PYZ0UUvCkRF9N7pf087Hlfag09B8jaKuVp7q3bG8P+HG18RfBwyxxBee7u6jnDJK8Th0zEg73heM04mcb2ihlemWBKp5BiAJTjGMTFY+fZJkjoEWwtIvmH9r9FisthnbcjhSCTw8rUCSspKvmALErTAMO7quG9en6uafcRQIUndT1GDKtNx28nmALOXiXczmZSvH/hiHwKroTrUSdhZgTg="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000400 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
