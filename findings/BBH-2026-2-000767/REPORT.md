# [BBH-2026-2-000767] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000767` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BNT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `368b960cacbcbddc47437e1b08942fd2789fc7bc909ed9c8fac3bfd5f14312df` |
| **Plaintext Size** | `1775` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000767",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1775,
  "plaintext_sha256": "368b960cacbcbddc47437e1b08942fd2789fc7bc909ed9c8fac3bfd5f14312df",
  "salt_hex": "efe83b91c09d5909756f7b19c970e9ceddf5bfbb139bc0d25d700ae8917823e6",
  "nonce_hex": "a68a15a27b1f6a40385db956",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000767|2027-01-07T00:00:00Z|368b960cacbcbddc47437e1b08942fd2789fc7bc909ed9c8fac3bfd5f14312df",
  "ciphertext_b64": "rFDvz9d/Ybt+ikP1yy1CWqz/cCUI6YeVtOCvX+84ZkRmHsuBvOki9EDAspw/ABiblrTyhc1mKN72i1lIVnoREMnnSmasxuDpO+ITvEkQCoLTSNgvPGgfQ2vQy2iVWSDvb8px2MVxuj8z23NgjVLIcoutP7xwc8H/Zvdg5REWoLEm85N6/kI7dJxYueH4crR4xomfUqq2FXz/vIRTFeS8H/bkuTSjWZYljszcqK5sAS67C+kdtRQRgXlSq0pttJXj1usPzR7TiuInl6Oo8ESrc4djYt4jVf37OZQgj1TYIH0lmWY85IWm7hrHi4fDPk47r/tw8PcLy/5hhVf14f2xuf0LJC8vG1EeFUTl7GWz7z34z5ehVxiR7il6Rh799rJxvSzuKpZ1HIMPCbjPgl85YLedQJAnGmM233JsyFDCBvVTRIGSqpJNsMBNY8wIzr25LjOW1YLp2KBjNAqsVtLmfWXezMLeGODWZ4VMFIKTz9qW3LMFjLDkVcPp9nxJYwsJ6sX+hSGwp5iCOcK1pBNm2R9jZ/fd+IKu2xJB4dfHtPeQPB7ZFZu/yGK+0F1lALTaiaggsjrt1tWTD0Id1Se0JJ4lMYX8RJFM3iHs52pCjrmz4q5PlTq1QN9l5yxeXPynBz2FGjmp0o4M2+iV4kJPKv43CJKCzLapvYWNyLENh4nu82Ui38rNdN4oeRcXdSr6RxodRaxxtY/ig1RhQPXk6dttmjZBiNu6RbQDLjef3PeEU04TG0cvkUuS4pYGj/OLJO/KoXENc3YvjjIawnGsMFG9zzmCanumnFO4zwXjaHYCIkFs0etjHPQ/4F3fCdwmyjVOhPTX/FKj8mlDLDHu7suHs/gzfxBBBKmXqW0/ih7ge5zUO8Az+8XlLYZPVsU1pslzSKFOVuo6FOrwhUgObLMp/oYkV4b3sfysPuL/UkpNwdEUSzWI3eUJDINa1KzAVzjYU2ghpFIN/4zOsIP/AQ4aHHCU+m7AA/VBjKKMFFToaPsSNj+A5VwOzOofC+aElZLI3syGrdAcKKUb6HX+kD7Qizcv5ckf3ZzKVKZYhzGfl1pxxl2D3YdR2wr8aw/fokYbz6K8C3kgBGaCigrxfoWlleyT3gx3rgHWoDIwIsBaJYyN63nifmBkT7xHsqVC6BJW/1Nl2A5sou+s9+nqZeJgrHfbp+ZFBGONTgijUpM6n2jq94FnrMfQG/ACcAb8Lmw+jjA0w70iabzGDhaazdbVfzbzftpHuAPCe3R2wLBvDRiiBqO4aJgCRzqGO3BnIaXW/AxomFotjkluHHP7TMxV74sm7wLEaTel6DDoCymvD/5voq+fTAA0azRd9km/DnEnyW5c/2Me+Z17hK+VH/P/y+qQwEH4DeKvEa7wVs0aPVLSna+lNI88KfBVqlsKsDo/eB3IaMPP9gQx4thoTbtjf1uh47AdS+iSW8ObV5Bd3g6lhfRFCqQAHU6okVVLuMCqeOShk40kwTQuofNXw6lDzBpHOdCYCZ+r1/Mrhig3eW7sukcLxgLDFxnoFNukdBcBB9Y2/EYOZYtS6uuzENsfPjlzk0uGPJ2JV6+Mt7YnjfYK2XkqPNOF8zgAIIWEY/H4bnnp0XZvcT5eg8tQydkLgdp8SnNnweRZ3NwsfTIoqg9xYgzEe4TTZondBWBjS/fcv38AVdkpoERxW6E3n2ZNki55vbV3By8yQhnebdU5OFZyzuOOXjKeyu1PY+672gnoiAw7d0cjA0cpQ0h/5GpoymCsSzpsOi4K0OtHcCF6ro8XNjTY7/FHl/FUMOsoZF12980RSbhttMsMKTnYDIvjcMZxHyoTi9IRMTmh9eizM1ls9THwR/RIEIDgaTEG1kGQpWRS5sJP5uKjheCYh4sre8+i6qJullslQRcszw+NiEje/4ML+gFNa3reqBPmIkcpLIWZ1xy7qkCCYvpvGz2yeWuWE+TxSalGQr04ksmw0Xi2g4mUveYdmBtQ71csEoh6q/xQyg+LkgwRG7lc0WysQ3aXQdxanrlxwxTfOWYm1CdBm5LQj0lQVx3F5arLp3fJPxbo3wB2BqWo4D+lTuGAfCXekFkRw6U0QTS7Q9hgTt8P4KEaX1LUKEhM5QL99Ya0LIe3+1evCt256O0GrhB4Tk+lrrHoEg55w47FdcIyTllDXihZN9ubi+nelLg9ALSErGDqZQBVAUuWoHclC2dLp4dllevlDtzlrvqGy/KxyEzaOjZoyFt80sa6gjE0ZsQV+VRTLzvTkN81VZSC7uj1psr1q6IOGnmbHdfJ4zZncbbEOFtKrsETGGw2zNSdmbG4+swe2YmD6j3P/sCrhiDl9icKwOGrl02gsqz1O6Zzbc4AiOKzK2It2J6GtpkChY8+3eQPn5DM8cwJyi4T"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000767 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
