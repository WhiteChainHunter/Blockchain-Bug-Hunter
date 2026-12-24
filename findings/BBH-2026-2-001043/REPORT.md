# [BBH-2026-2-001043] S2 Medium — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001043` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5e2e9c0b4d705d686214e8896ff420b7c991e0892e88050ea7ac816b89f497fe` |
| **Plaintext Size** | `1188` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001043",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1188,
  "plaintext_sha256": "5e2e9c0b4d705d686214e8896ff420b7c991e0892e88050ea7ac816b89f497fe",
  "salt_hex": "d214724ba67a371ecde90a539f9abc93ccc56a4a9a22f568b9a6e9e8771295ff",
  "nonce_hex": "a6d83beb05f05cb147c902f6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001043|2027-01-24T00:00:00Z|5e2e9c0b4d705d686214e8896ff420b7c991e0892e88050ea7ac816b89f497fe",
  "ciphertext_b64": "645EOTsMCNxzB0/5j7seGS99dR/ZgiEZytl9yIKzXdSpceykW5QpNpX2BAU+MZx46iiFdnO/7e8x2gZJg0w7qudeAT2Gve+LgTDV3xiOK0wVXH2DkPj0bEULGhGAaD/GuRbmdB5m+o8UMCG3prLUH3tg66ZjBTqCk7mok9AQtK9+Cy+jy0mrwKW2cyP6ijfwLMHznuzq/PHw3pJR+x7TQOk5gM27PIAxP++K/+hH6jeX3TP8mKfwHIDkHP+MHFoiPLPBHKXb/7ktSC9KfvY/FkgnxOL27+8X8lsKWlP60X4nw98HUUxGhizvNxeE+mm0WizaGwfzpGhIhZfgdsm762jCRXO6NWVnlpVg9G8tqPIi8gHo/pX6hmenafXWLyQ2Pe/KbI4IDRbcIs9svg9QeZmof3f0rN6pCRFMoWZNLbT2u77TgQIaiQFGtJezuciBZGM6xRB+keilMjbu4vwHEe93BSdi3xnhHucGuIvAI3l30juHpOWLxfoqFiVXtT7/6VMfQ/5UKfGUxTC/K+tTbKVLAkXLXVJm6qzmE0cddi6mvd3UkNEvz468DZRBa5Ta2wwu6lapL7zr/caLfTCyC0do+nI2jCwoqtStgjOLcG5y9+CYRu9kXLgYpULLzYqOEBlHXvUoScrZLMujE8mMQUWjvZ/YEmRx3leznT++L2xvMYe5nN/TGe053E6lIMcsTSKPnh9gM7bmRQCd5GweR+tt8wmzK8LbeTE2Q9qhjsQwNctcmQ0F0CtxaapJljbsQfQgZWT1cGXjabSCq1ylCTlcnCYiRgQ1IhS4RwnzjarGqX3XtaUQFbjbwwwlp0nUaPQ0/4/y+X+eYMt9CbF0b4hoBW4a9+uT+NnhPWrIWpKQ5+q+fN/yGPvDHmjSqjNbThHYpyXsGc2CH7J2BQ0uR5PYOd2uAryURrbl49sl0AlKtgWHPxVoZssE/zJb5Mq+reR6HB4aYFQr3taUfIbCW4EI96myXZd+RoEPX+Xdi6qPIaZj1e/C+SOIjUIqT63ORex3RQKbtJrA3rCrq0uvZY9RQOE9DevTqPyf19dGCHNwJuIi5SmRDetxc/tBXpq1ns4rlRNtY46VoajTk8rh1gOSb24GIZ7Jf1X5MPB8LVI+8XJtLtJgTJvYGWYd9un9UswKuXbAymhpShEBte4CuwpTKoEmKQX4tMqSj3rEbZ5QCQPenP+5jUuuQUp05SSNedNbEddFxNVD0cT3oCNR6K703ASAgWaycJkE7C3Fpgyo/T3jUW9F6rHVF7wbZp+xc6CTEdJrQZiq//CLc+Dtag1J6uPiItpmyK2xyKh7/t2ZF9x/kVFAumXRBDoegngITVFWeUh0DSG2lD0qvyLtDu5ovKcOGKLOv4mfpGW/ObCagHXYQODw+axLKn4O98KBWyN4tK5J/Uy1mD107VM/+PHt7whPFNdcoq6wsOuPEXV6t+E64tp41XUOHTYw7S9Qo4CUShw/zSyZGX11rTLktr+f3q9pbfSh67zQy38IaWG+j58s7f/a9Yk8t77SrkJ1tTdGt/1/ZQJDb7U6y56HndWpjHjhxVf/BBc22j1cPrx3R/t75pa/OB+ABM6myCKhDOc6ZA=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001043 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
