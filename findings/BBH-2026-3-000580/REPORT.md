# [BBH-2026-3-000580] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000580` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `197298bf6b556ce506d7b32e5a5c2fc2c4be4adffca0bc097a84a33d057c29eb` |
| **Plaintext Size** | `1282` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000580",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1282,
  "plaintext_sha256": "197298bf6b556ce506d7b32e5a5c2fc2c4be4adffca0bc097a84a33d057c29eb",
  "salt_hex": "71aeacec718265bef8bf33c2ef96db8d5102f4438db8d5eaefc687808072b4a1",
  "nonce_hex": "049702fd273a30784e9a4d2b",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000580|2027-06-23T00:00:00Z|197298bf6b556ce506d7b32e5a5c2fc2c4be4adffca0bc097a84a33d057c29eb",
  "ciphertext_b64": "XewxNuR446hTitlLU1YCnZc6w8HG82EtUdK0sgk4qCPH39lsos0ob7GzsEX4VddZwhfeNu92a6+dl2q01R6bKDEQf+0qiI/Mx4beZfQDfAr1ZPt7lxwZVM96NJuyjP0r3eJp989PuBNu5y7CrYF4uQ4dU/iBop8LohtTcUgVFQMU2eyWipgv+5TywUdQggp3unnHjk1nwfLhqLaljKcZ4MDvarE/2aYbupxJP0sU4+z6yP62Nv8F5pGregSJZH3uEWyjipfTcxHXCq2bvbARZRv3KSz0W/axaEWa50DcaFj3f3P54xFZihrxFT2KLS2Cg7E+Yvt4kWZm7G21Iz7NdYPB9q6xaWfh1s+AbdPQMPivho1iFA0l+Cz+zojfNfIZl8CvhSAtNZeaGJPOvP07ojBZ2apz4m08K+2cO6Yu/Moy5hsey+Z6W58wFOKi5e14TBmgn9fr3IK+Sj37JCphMp1Bd6eA4019AnyAuE86k2BXg48H6VWLCaMnhV4/PeKP2S/9dhsugCeI/ZN+13RhaXW2C/efUXG3XHqgAo5PelU1HvPhDKzBziVCtGyT38tlcC9bh+/S/tqu9DmsLlnlmoXH7fjazitCM1mRan/2orHvat8o+cUsnPApykAC7lz1FZ8r5quJfGZ5cK1TCEy2BUKXwzY6yC1bcR73wd7XGjIjLhvL+VE9Zf0OhIY7BttX4udvdw5Sgly8KevAcmeAdGN9wCBBzqV/XGFKyt2SBotRzUn+r1DqLaL7PRwxjCK04Yc9Gtvvo4hSTXtYB4Bw83XYDs0085/8nDS/VnTR9tGAFbAHMOAxmsZqkHqCCi8Jbz6PURWdbTfSzDMKqa2sArqmJbAWw/Q73T4SycwXb5i7Sv8pa1kSOq4zeoaaJ5KvxUhkVbDwPlJyHcQM6vaILf+WDT8gSGS6sziPhUaMUpkk1U/Gq1PdQwThv7q4aGlq9WOdLVSuVMBPtLY0PjLDLE0pX6rviXC1ORCns/CJ40mSC32EGjnPw4ZiW5W9uNsUlp8GG/QPqyIXVt1iI+aAlIkp47lB1BPJGKJEY7HpEcYqQvvkRdMVJBqS2myRXbbfv+hYadmfKnmV54lhxDd9eWsRzgLr4K6WG++nk8e96xu8JB/lJBzT1w/oEyfAqmPApD6T4VdRF78tiDIWGSY0fCfqixs6ot7FWsKHcDFzalj15acBcgX/nO/gpp/vUEdZ9fvIkIIIexsM7FFBYZHPUH5RC42bCRUro9Q6ZcFd7iw4xRf2xdiyAtKMm8o3XF1cqMfE85klB9b3Q66TSQtT5s6zwqLuOMiXl+e9NHuYFdRwurGPiSWvy3472PIvXsbyVNfalRvtjNSKHpMJmlQri5Cl/xxy/iScYOKEPMa+hDsOHlUktxysS4p27uCdaM/f8XZmncLt7VUhFD4pL9B4Hj+FG3OmVRhT8+qRObBKGKz4unPAF2mx+dHU5lOAAHuFzWGq65/e0a9Uk42gsWWAbDldAzoNYOBYP986exVrAXkOTN109SCeQGGKmT/Xyi0sC4u77KJf1CKUhZwHo+L3DrV3BCMafKIx3foq63LK67tSxCAoSkTEYXCAXmFBULVbeAbaHIyBTbBUBN5SJU50GXkGcCokrUde7/AtEsO1YRSzcBm+FKE1WHu/B0bGxtALTqOimheMhw3fQU77zAEcUsN1nZraQ462JaJXjHa5zgQN2R5h0bppnt96zdiCb62AuUo="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000580 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
