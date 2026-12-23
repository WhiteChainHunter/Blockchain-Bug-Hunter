# [BBH-2026-2-000401] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000401` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `251c26690c2ae1c900d726f85f8d945e6109190629ba117695b029b1000ffd57` |
| **Plaintext Size** | `1469` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000401",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1469,
  "plaintext_sha256": "251c26690c2ae1c900d726f85f8d945e6109190629ba117695b029b1000ffd57",
  "salt_hex": "7782636de9e1e753a1c015887029d36da8440a4ccac6b7be2d35d7eb8a8d4cc4",
  "nonce_hex": "e4c07b992143398e13105837",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000401|2027-01-07T00:00:00Z|251c26690c2ae1c900d726f85f8d945e6109190629ba117695b029b1000ffd57",
  "ciphertext_b64": "T4tv3NWeYi1dlORnqbbLzsIdU0UDjNS9rVMFcgkUt9wXcM7AqtBsZsgnV6sDi5Lb9JDjAAjuvWYMB7VaV60vx2htqW/24gPOgTj6IkhLpEeoWP4h/Qyb+vAA4KLo1+Cp2ALNUlZQtlGv7KWkfNv6jmKZNfybmYaJMztqf0FLtrlsoEva2X1YswFZh67RHSQRT7dpRipIGzR+HSdP41ZT/TcXudr+NwMakI3hrBknJXSmL/S8rMGMI+Tp+qay9zSqdJg6Pv7eJWyT8ehcHDpArt9Z5M6KU/Gz2KRfn68gMzPL7F1+EkatF0YqjsxAFVZOFi0JHvskEkUjXD4GrKKAxslWPPAumRpi4OllY75/uCJRHGDWXuizB2FD40pdnowhUlDfCDKR6dySGYqgtKZ91wMhMnZ69JWUtdnGew28w8+ATiUprhlRFY9HoLLCknu5IRAJfU7EV6xiRjiX+ClEx010debBTuQC5gNOf7QgFKiWlISSFK7PUh/8DgcNY60Zw2j76MshvkqLCZFgaifcM9jxNqU22FAkiV6fHcAUngqPNi+AFoemDXstS4TNBvSjzMKfcs18TNACPJsfaErCBMazy2K+g3qo9OvF1ESDpXYoRiP82poAvb+IMou8ftV78HPPx0OhlT5Y1ujNIL11wmnzsexHEXvDBmi6DwowYI+opBB48nkHEhokqtnUiA3HNAFjEcFuUtg+4Sldrky3hcGKxtAJJui34d6eJt+OdXs6mfPivv+ms1T0es0kIUBNhEpVmnHpWRND5cil/e/RTrJQpdUszibcsXu/EadSYkoqCaThmtmaDYgOckb9i9WfsIiVAVyTBAR+k2O8aG3HknwPAK/JyaD6iFSxI9yJuIHA+hrcpwJ581pOqCQeuvHf20t7t1Poruz8XrhUNbFkn+MLLcwKtTI9DQiQiRzYq+56kXQV+dtvGSFVp5bJGTXRzaDU1F1DI83z2FhpV6Fxhv0Ia+M81BaauFjF90ebdeYwQqw4Ho1YSDqLaOpCr4XTz+6M+JS0iJbTk0EpY1eKaeKdzfBe/u0C5nNOrd73K7I7YRr22Mj/PhLsthrrq8TzFx+rylUJEt1c14rPBSvRRFPvJtH5yaihEu2J8lehnBQp8O+HEXh5KSgkx8lf43RkqpPqLJOKcDFC5mkNuLsqSf22/9g9AUxqXwuXwfQHoW9NifK78tZIjeThFoA7fWSLv+IUSkrntP69biBdAuxX2bVlvIsS56sRDW+3AnjS26/sLBiXNtOE9TjXNt8hN/8RmHWhUStzbtPM7k8ffbx+XooM1NuwaYsCYy1pI+GhA6atObGiolY764jUySlT6jaVRz56X6dsU0t0xxlamWc1fVWL7veB3N3pVz3vU+X9GiXqhSoI7JGx88HsGk00NJ+LjS6cn738DYRSF1faJyydZ+JZJclvU0BXyOZOJ30zoTdi4u3L229d99e30UACUUACdLm5dW/US3iP25e3gos6JvxmkIBE9sfCHm5af6S6QPxA17yDcRsy/rRMg64AEU//AN2AGXG/0JQkv7MwCKRexhGrYkJLgh9lYlwVniXeTDmeR5oIsInE+svbbKjjEHJgXz1doxLgU1Wmy7HGrF8eiWHLQ8Of2nHDttsEY0xETiPNv7NxIWAEewSlXhFKvQa3Wf98W5RYI2m+H2I/CCrH1H+gAzpTAPE4ssGiQkrAjG/mg4iNP+dd2Xu2krtKWRE/TBGm7owrelIiJLU3++q8bYnS8jefvu/ZT+JBI/UfxExUI1h+0Ka4jcdPqG7e4tFnF9CEpsgd/ybyO6alsy0xoEeYjB1aqXWe7bL0sQDh9xoweYQnhhBBkPjUpJ9bsUk+SWPq+GAgSrRxU2/ZmsofFHz6+DGU/K9ZeezTEatKfMX19v1IGgPA+7nABnFfilTbPu7V9RVVAAj8WiYP/dhvEgdFCVG1XUgrJmtPZpARzzZ2soZe1gGkfra8sStR"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000401 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
