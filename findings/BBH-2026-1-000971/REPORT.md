# [BBH-2026-1-000971] S1 High — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000971` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [super-quantum/qubitcoin](https://github.com/super-quantum/qubitcoin) |
| **Pinned Commit** | `6c4f95a4c9b8975526fc7cb2eb32c721ab178cde` (`main`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official security email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QBIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `8836fdacca553a220064cceee88fef55fc75ce1931e57b35a6416afd818befe2` |
| **Plaintext Size** | `1418` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000971",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1418,
  "plaintext_sha256": "8836fdacca553a220064cceee88fef55fc75ce1931e57b35a6416afd818befe2",
  "salt_hex": "a806a0a6ab636964eec63b144614ff0cb38d63ac9cfb22ff5a6eeeb10973c695",
  "nonce_hex": "4ea8e3cfcbba59160afbded2",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000971|2027-01-24T00:00:00Z|8836fdacca553a220064cceee88fef55fc75ce1931e57b35a6416afd818befe2",
  "ciphertext_b64": "K6gzy3daLXBv8bYuQDMIiRV0sSOjZybm54Ci5thOIdyt6HFNkVU6R7sSpKk3Acp5QT7Ex/mzJtuDJg0H0tW9/KWadu94ZoKJjOMI+pR0N78+XaNy4HEhpfVSDVIlf+RpoVS+Losv6xz0OZAlWX6H/ztEzr/ZtjxaF+Z1lqV7Ly34RGVzYpK4Jm3d9dSXZ6bwwh+DrC32FwLUTbLPAfNxhwsGIHCkDk8WoC/R1QysLoV8SZ2KGdU28YoPrUttZDJGcCJY5hkBMnlFT0kQsydMCALv5s4Y3AeJplR1QyJOMSYRgxNfgItn0g82bUX4QW0T2rY1UGUyKKf+0pYo0dXCItdApvalxZPxBg2k9xD2bjVBfnrWd8fjbRG8o5232lSqnxVjzg4BHbW1ghZMtsGvf7IuU/t6Ovo/nTAi97/SXbi9MUHFnqJLVybG9lRj6AMSPc4CvqYld9DAnxKC0kOyxRaJFJE1Rq9ZGGaTLpZDKeqkN+JygSQEFWpHBu7Xpj9HS3hmhL2tkZmdTYssOR9/xUDElD6iKxxCK2KNGOp41TNtQXeZBbfdNNm8QZ28O5RKKuadMptBWxEzJErMwImApXfBZrfe00n9azHEevhsewiyXYhigQOzjK+nqHIld6OBSJ0cwKrWmJJJmygq3EMCZdhWfoHGHUuUMfvsnqbAwp4bswT2uQhyXBLyUeanlOGuDt9O0fwgRV32xruEdEIpcOzBSLOEcRcYNQwCoef+lFcll6HCvXL9546GgzZOqlrKUtkol6PvFXkXklI4w2xfX/9yuB9kEs57O72HppmMqvnbr+S5EIoDnlVA6jgE8A12rYlgUtLuIOjfdSAfM3wg+edfQf6arGBeaHaNvfMeri07IpD1YueP/c4gSQlamvAbmY7AjHGsiPJdr1on6e3/NaT5giK5PeA23qy6hdzxdhFMXl7QC84vNPkLlGWYA4kxQG8GqzjORSaPx+E8/mRxwqxmg5MmXKCFVkG07D9ccbCZvMBkgQ580ODKlJsknbQunozBV/JpdmHTGuWL1bkuClHxGjr6ZdyRwkTPvRzZ5GiXs3+IPoNFWN9JfwR29+xMDgvQuTaC0GdnXU75GXKEPdHXylqm6G1MaftHAYbr2A4auMUL85idDBYO0FK5JQ9KHXgD5O7tPn1IrGfqVS9STcUt/GBcxv7eYuBlqasdNG3WAgQ2Rvo+MN2LuykJSVqp+g6eDrwZi4aGMPRcsk5YGgLGCFBrNU8fEgJqxxfNaTthB32yqokxWJko8dmf1TaJly9BG8sgEKxL8+XGo5UlSDRxSlKQN4Dii+L1iG3bkvaZabS06kWYC6zsMMM0dfUgbzu62v82mUyjmzgON7KKleGMUgg7Mh/LWAWcG9frn1AnaL7O/VvhzOnXtEHDZTGt1FD5rIT3vmw2ZtBEUmt59+UWMyuFDONTw//hxlE+asUrM7OTapiu5JP/pyeAeTG+mRuv8JRNFfh8+fxC8KeBztO3WVecuOYmtGK97SthpG/88DfV91lv/tsKfsRseHDDIlzb7kaIAVdgA1voCCTxhQUtCcVCqj6t/5MX1FOB6AzqwMxbMftDbelWJG1Hk5ez8oE7WpkV9VYiQbVopgWKWBrQIl7ZWaDqKZQrloB1ktgpJCtjpB+bim4Ofg/d1+ihCsPz6GB4bEsCaD+swIgxeKWfHJTxm02EEofCahMd6S6Xll6gv9IUeWCQ+Qk6lDRC87d1bKE6fHt9XKlZHmfWAartFm/f62MYl++d4H9D7+qo7lE0L6V1UylyZScgQrL1Fhk2jb7imtdMJfwaS39X5kOyF69um3nzelHtuL3u/VCJR/k3aRjWqWv+A3M7PCYx/ID1+zY0GRZXfJ07iMy1KDQ/eYVCEPvej3V7MMlKa5Cm3yWOSrxdTB7S"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000971 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
