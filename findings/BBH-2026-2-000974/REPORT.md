# [BBH-2026-2-000974] S2 Medium — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000974` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `d8699cbbc5922e4107545edf4732d6531d9a6239dd6586b40bb52fb1f10f96a6` |
| **Plaintext Size** | `1473` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000974",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1473,
  "plaintext_sha256": "d8699cbbc5922e4107545edf4732d6531d9a6239dd6586b40bb52fb1f10f96a6",
  "salt_hex": "fc254b84594013e5bc89b694fbf0799768d52cdc270d65035cadf23a94eec22c",
  "nonce_hex": "a393d3b55b7dd64abda13d28",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000974|2027-01-24T00:00:00Z|d8699cbbc5922e4107545edf4732d6531d9a6239dd6586b40bb52fb1f10f96a6",
  "ciphertext_b64": "pjSi18aTzkbzP8wAUM1W8JbVt33TUuC90EeVwoyDZOMxjEWZtAvDcMWJJDtoCTDe9kd9yVD1TBOY+aQFr5d547FToWZCqoFGN9BJX0s5j6vaRk1vu24u/FA1m8QvbKEK4mvDDnb+dnWkMT/yTNYv2+qMHoHCd5o+uItAgYCEU+8afD0ApotoJ2OaPs3GcZCHqRU/VpnzWzJ+GiBVZ+ghMPdbVDYQjJl0OUrNzM5bc9WofiSASZ3YZTQW6z9S9RqF2Zc9bQ1lYS2Tjoyu9zoLO094QWwMk/kk4Zf362kLQDo5635yuWddQfLRzLr7oMXjI+jEkjO5c1Pklr3+l0spvvtiZsp0PAcMgLGMQ6s+hk6q3ITaka+MXU+driRgx3xpNJsF7Ap3lsQQEXpACcd7a9bDlOyShAFyGhUVA7RuGc3MYQGLK3llKfYx2QhhUxqj+bD083x0hnhPOwqDnU0l6YgEpYdywP8Okaq8d702MtdLdg/Lzp1raPsxm9uxC9q4cgmdPkxNYoeMtCPut0jFd6wj5lTh/8+wxF53FlTtR4PTm8IHuUuBbE4VWF2Ic9BlvYbr0QYSGiGPxy0uqU8Wyg0MKz1nCrh9Y+sv/rhzaBpoAyiZxh+dfJf7tguLPyQntd9LCmgiZNadfcy3B9ptjXPpWEiAp6sYAtiG+scVh/hMAC35H/t8PadMal9Wgd1jLQsJUtwpH6Sb9cgCiWFhDWe1cbZ5Ztig/idjuwOiigSGAtz65YlvfG0L/0uceLCO5Cpyv0OUl0epzdHiErTef72+sacGHRf9ZT8LrTpjipCeYaiBSxEMMZmxUCQihdjmtOdtAyjotNzHVx1HHNUbPAWgHN5SAfbzFW3XpMtEvMLW/iw5jO+8n3h4KONRaZ67HPxVv9SoZbYmy8rqElS7cfb/ABsaLafDy8sdJKpPSb3jkCzpDTNNjvYsLZkEnpqZfBDK2AvPBvk26lFA7j+U3bcEdr0GR9scMhBiOQcWvnqHJ099JLXEivndMwYbVpj46zsUf4lMNo1+aMFciMPdus3KwKJLWrdr+jz24qFZLZySBUt2ZLWaKmbjgcyjqWSbvfxPDyO1PHb0f7q0ZYT14XxlZpghh1awajfTzt7nCAkdNb3UivT7uKJOL5MCmkKtA0kpPhZ7TqotvbKM2awKFabuP3dj6g7uTzDlM5wKNBXz+UpW1gcCEQHNrNACY+bpLZx14/QmOrcvO4XsTg2ZEveyxJLaPQaW5I7fVb3lG7iZnfcZr253kphmJCyEUB2jbLUbjLGmzzPCVAecnN3LhemhG+B+y1lbquLB+vYA5UHljo5mBTWYbD4sjgaGev8AYZJtr/VsORIYjuupz08VY7vXOXNYVjiu+IAHSb2j10FkrZwbTfg1LNnyyTR/rysCY8FOAnCxCk6nV+FS9/waG+SDAOz+NvgdcDTt70rPZjos62nMM42UgOjIP4FiqcWOUkE7kp7Gg+yk2/CjcD7yYBMNUsSBXLdHd6y/6Rh5BBR6uzdCmQyZRojASjc6Isxtdz+Rxb/j58uUTNAKgHCc7DI2hRAHazX7Li6VyZWamhk/eS7ZLObd/Ols+vCR0eQhLig7ekxrQtGXC8ooXN5uPPPNhpODPkfaajuEK287NjSeYNelXvlWiWxz0itEJUNZPYGkcpNxU1BK49WNSd0+y5rbqPsQTTxK5jHwxg2gE5wfH+TwXljeBqKzGKPnc8isF0m1MpS5jtg5AFgcoHIeunVRwJ93RFqtOY1drUhQxBxWks9EM/OGum1QzHURB2HUSVnieS+hG7P2SuyX/COtb+QjJXNGRpJkPifa/cy94KB5LhHnZ+PR1s6MQRWwdS5InuQiqeAKpnzH1XJTbOO6WaJSZm3I9KbNXN2yS+n/B0ZAiwbfr6M7T4NCovsKN0twn2J1mDcYeeA/fEow3kkJM2ep79Rhs5TYwnr5VTVwZo0ffpe3aomK7nw+MWVySOHCqA=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000974 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
