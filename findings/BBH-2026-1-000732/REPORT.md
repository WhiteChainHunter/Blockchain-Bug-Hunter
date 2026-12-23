# [BBH-2026-1-000732] S1 High — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000732` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ef54c24a6b14cdddb97ed1cc48e2a006c879d40cc375dd4eee0e8b23a1a45399` |
| **Plaintext Size** | `2785` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000732",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2785,
  "plaintext_sha256": "ef54c24a6b14cdddb97ed1cc48e2a006c879d40cc375dd4eee0e8b23a1a45399",
  "salt_hex": "1522b1eee5ff04ec7b77dff5fea1a94e1c52273f509336e4aa1dd611b5c817de",
  "nonce_hex": "6db099f4f21940b7edb8649b",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000732|2027-01-07T00:00:00Z|ef54c24a6b14cdddb97ed1cc48e2a006c879d40cc375dd4eee0e8b23a1a45399",
  "ciphertext_b64": "QAyAFqa/0m8TaC7nddNt15fiaqeTJCBaQxgjt3duHWRnAqsPdosYvxRjKxnojBUNWNlf8cVwMRmkk+lrZCKjUqDUm5fYCm9aaoVa21Dt5cW+iMWaTz3iTau+lTmo7CV8R1pIgBFHhmU4Y+1gfwnrSTCpLSfXlUCLtHKbKlYafzCcz/PkstCL0LviAN8B95piRV4+PChccMo4i1tc5XS31p0+uOS0YBRxbvM/q7JMJGEglZBJdBw5rsN7cWzuECWRlPYRQ3l3VKB8AxJUsqtKn2F+wXqj8YFx1BVCOfgKKz+H+AuN8XN07YrK+IoZLtFTkojuTpu7Y6Xzszi9Fj4tyUh7GJJYAFLt1v/fMksFDqXkw4IvxxpTFyKLbHUtt9eG7zFe+vplYiuaQQvuTBqg/iF7s052eTV3LZs3dz4jYrvamnhMjFmlzv/er6/wmqnXJhHAFqat5CJKbaC/GhyCJgGVHdORvCTnpdhojeDkQKGhkdqayPaGm9+vBZ6OtsFT78jNCjzVuVPpLXGMLod42mo6gaPbXgtfsmOSDcCT9aEt5Z/IkQSJKmNCW/yeiH1WxybNv5uhfjHhnpoS+JKXV1ydJ70SAICq5VNNNhziN9Rn3Sv8Gbz06TXEogwCmZVfNNXB28R+8MMz9WvphLhQD8NP7I6HveWQMVknamu4ARc32UE8nx0dcEGHYCoIm8ofSL0TEsGDvEuuNWGByt/3jCYrY1FvMHSWkxoq3kGccDFuC/GwObwtzqplMOOL/WB4PVU18rCrrKCNbDsGp7M8zLBAiXN8V7Yiiv/9l7Y0Y/jl4XVn0nT+jcOk4swdO8enuF6l6R0JqaRY1bR87J8gdb8kChNnwpxi7p4+fEuI+jMNbS7RJi+86dilTv2l3JKOuU2JsMLkDM1jZN+cqWjBHBS47HUl7LeGS7nD0vIdmKYHYLXs3GFnTKMDpdIWTW346fDxeMiLq1RpEPthkeScFlxWjyGYGsddYzCGha+AcF9ewtMf2sWyeVNb08+MhgM5Lc1dsRa5nAOvZtpJv0M8dBN+3EqoQrOu2BpHCcr0+jcagzKEhLa+rJHkH9GpvLZc5e3ZDEKYJklemoL62pS0NQ2NJidOCeJMtxIPBWe72/BbV55FRV8iHJr40xTK99tcRxCyZEZfLuC7PwMbSKWpu2hjvn6xxQpLAg61B1ajbOV5evjZKdyJjeoyIC7G+t1JmTgJfxrUZp58if4gqIRzrM6a28HsBQgvj6QjvQYn1d5PDRLbFG+A/z3DKxTpG8hVE05XBbM88uvcdggAKL2Ol7XafqJHcoJPFqhaZV5Tnug8YHjDlGTMIjpDvoK0NT76zuBXvhKDL2g3YwaSAbBLFehu84NDoMEwvpZFNflGmHkE1ZnshSgpHI2Q2x7kZ2b7gfaFFsEbhGlGuFTi6j7NpizijUIfc6pgtT9L66pUtRk4wPuzfBNkyep+fmOQWwjdw2AhaZCIeozfQz4rN7GDKurJZ0TX8qgsvJLSKCnc26fWDjK2313BMMRZdF1YkS+ZWu6QeQ2+UrEZiatxONzulhZFw7AYAegxO2OudZYWlRda3C9i1MEb3bsX0FflF0x6lGGh/tJ/ofVR1hlD4oSttqHrf5+cGrhSW2FzdEthDAiSttBwQ9vMo7AubZItqarnjmLLfgtjHvr+z8pxMuzqhMag/mcVNxSw1yI4F6/WEkrIcq1MqMGLEkUfSSOy7LTWGaZSnE5f31we7hOOO/j2vXQodg8SHeWN9hyW/35cDGrLNFIigGpEED2JNjNVs4g0WluYQ/xhhgIEHDKJlMgYe/QhT1amVTmJ/F7u7owWpkkxwd9fZ75u+vdaiYKMxy8KjW1TjrMnV+bRgh6UHNE75FLvYnnKhdaXOgGBEuc4anR3TdQ2oAppd7PrBk50ON9vH5G0GqLT7CRWKnVT005ngeTg/Kp3mXMU0fFhMy2XqCRI1BMmpgI8xJgO1f2+RMcs3DkULRQNNujoJXOi3rKRjdCxdH0C0UKFlhWDRKNlUxK25msKbEjdDkLF3Pc4Nt9OlNUkFaZK5YZ3rY6hax8Sbmhz/7ag9vEeLByFVbL0EJAa4U7X9vjxQKRuVh3Pe49bpOzGq35zsqa77Pfhi7ZFW5HQ0sVOICOBA3UpOKS5DQhMaCD0YjWnN/WgP2PTcvpgPCVLSKKW3RhrqX0WceeGnVAP8RtYczEkWByaVBjKYoaOXw3gRkv3BpJXHvWhrXK02MSNlvBvqyicYu/N8+/ZTNhBhBqbPe+TT+wzqWnJt+GXal19DZBxmtgt3UOY2VdN+h9qmFms8B7jegAEq7rfUjtCobbe7JfeN/MLPPSPZWxm3wxd1U2hhWY/jJ0bWY1gFHgs3sdy3n7rYTZL0aA8uLxdwjxF1yqorFZXtaV8sRvOQQ0385oCLhnCwHjmwvAErVEwhJSlClvrrHPQKfaICI/5M3dQBpLIVdDUbVuBsFacvo6/XLFVNEhW0lQ14q35Nskx17YrPKNuZIgb2+B7BDR4GLR9Djr+/v5cx/U5Cz0jAq9dFmm1yUshL4MHqpJl4xT9JlBQKm6AUhiNbuIs4V/EESjE3+nf9pObxAkurzCu850KUOMUTvVmuY7Lv6l7yf7lWY56cOH3uXHXBxKQo6Ye4LTPLPOd0xgNVtamrnyOvWepKCZZkwO7PPP2OsYp4NVaFd3VWeEI3ZQsMREsLXd27KMa9jE3SGyOR+H5Obb0J07K5Xoc2F0x4VwZy6VQuBFpk5mIX6abaff0jVHpdTew1YvX6xw89Z6HRFFDO8urJMXWHPeaP2oRJxPjbbmWU5zr0icpu7CB8um8n4s2zwlL/DypqqtytpBZDG6ehSzB3H32nUY7tumFrTTcypeZbfQu5DGAHSkCgDsJ6MyuWAlDUv3RUBYOuc74R6Mbhc6hvMXgtwj9zoDK0wWqG1lgP41Inxkjo1oJyI3vhohKpLxYO+kXdFEuFont4jt8rAOJbi821sx9Wlksy2NslJFdpQoEQWHITmwz9mEW1sJzI4eVk+KEhYIUOSXhIKzaGYZlaE9D3Na2uJdiZ1HWKHWm9gs07DsaU7ZmKWabG7vJJuPWNYaqm06BY48rrLiMpYFs1cLGe43Qxi/aiC2FxTZUpnEl2kdSwy6d7CUo+MjDA17zBTP71JRTJRPxKMKB9kzVkIAmW6pn4/LUV3ZuCEnEwjv59Hp9myT7yaA/f59ganmk/Nt8yXLuXVb3e9IjX0rdOvuBjvszx8z2EDaplZKV/bOcJM34dHhQBouTTspN9X06IFePazfoxBJnrXxdc4HbDqnSDWpBruk9nsxW6TpPXuPa6J5Gsw4z6k1wvangqfdRGjHmP66S9+/73WyJbd9+6OqGj141p+eK+3BojA1L0KnRLObLY9mk/dVL9o9ceHZCQO3IzBT8PTMzcDefb/G478bpdtKO/vGElURzhheP50Uknje/J55JMwQhsGhm3SHZCTT9h/n/aW04ZafAkZN34Z0TD2hEXN4vcRGhfMxmII8j0irhZrh0rYu6VFUW15A8RWSPGhDcqB03x/3Abei3PmGuENIw8xHxEWSt7HpMXzoUW7LPpNvAxStiOtD0ID/CXC8Hg7LaRIZ9xyTFY2w96mmTYVqaJ8L+Azd0H7l12Gn5MAlDy+hk+Ciswtf3zp+UdoN4byxNoyPE1i+HaDzL7SFW5ttImjCxP+4OSY/tcRnJTmaeJfxvhtKMdAk+2Ro="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000732 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
