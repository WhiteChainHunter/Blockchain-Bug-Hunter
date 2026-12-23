# [BBH-2026-2-000743] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000743` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `47ee6ca8f5e6c24bbfc72e9f21bf55e7cef75103175810937a4a7645dfe22f3d` |
| **Plaintext Size** | `1415` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000743",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1415,
  "plaintext_sha256": "47ee6ca8f5e6c24bbfc72e9f21bf55e7cef75103175810937a4a7645dfe22f3d",
  "salt_hex": "6bd305a9a3a0908bd5df5d7eb70ccf5edbf9ddc7a404c9b7de4c0487c4be9179",
  "nonce_hex": "9f32e94ea424705b36ad47a6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000743|2027-01-07T00:00:00Z|47ee6ca8f5e6c24bbfc72e9f21bf55e7cef75103175810937a4a7645dfe22f3d",
  "ciphertext_b64": "hzL/6Oc5FJuC3N555b+8aqnvmjbVp5NzFHt3krWjutZWgPF4GS2K5LJbnRzbN4twQUrQ3Q9qGlUU6CC+SjvvsoZssrCMXA6n6hlkD7WgOTbXuxBdFtOkg0aHq55/vH5NqW2LD6pr+/3fDUH6D5qP4GPm5aiRYvIK8wMzaab2o9KdeOKM2kVccssk7topUx1VQ5d1ZtJVKott8Bt+Ks/rJIkrxt3KPX38R/jcbRSAsdm90axSR5FpPvAwl+dzKUKvXglM67X1nD9yScFLOyF31ifyt39JirKPv+sm1mhIa4ZB6eK4soO4HF/BYlMBF91IaUZA8fu9FhJx2dA5+bRgRuqNlsWcF/nUyzmtjRuq8HaK3air+ZkQdr2x7Hfs3CrOP8mqv7tVrj/04bbrWuEnThMFzUBGQiesDR/edwNQCtW9m3CXa7rxe4vgUL6uNFTajJHkVpJuAdM8WnkPzJiZVcSwoknKPpPqh1SqDyqQzYtVsOgHTptAGqlwKwsEuFqzjEI/0VA/FEqvdkUV8zqDys5q3X5dYoBi2gUNaNCOt8DsByPxby+WTCgvh29uISngyLjZcnrlPy5h0jCjzoVRJ0FDVSkjxp0+kv9djaleOWSY3g1ASlGSMjV9rY4nha7ZujaK28yFiek7DOXdqDyRoK0wuDRANCelL3F1XgeMsjAHoO5t20YdBPDK0lXKfOzPIFiZphrr2frgYfBFBKtXQ7232tnnL3vSN3pDfX9B2aFQHKMya/cgvUU9GrKHHJGmvrXib7MvTfuyipopGZTpCK14qObVLAuj4GhePbLHi719qi9JiAhAc+AZpDcqvdOj6M4lg4ahmPUe0trwZJM+FOjnrn9e5tRt9H644aaIHy3K7F6AaCRm55KJrwAyvzOCaNicOD7teB2EICCH/bPuJ1E+ke1yi50ID0pqI3o9UtsRt/dLBFZd2undaMuVjvvfLUJvs6BSsTrfKdn+7WR5V3tmpxx3/tnGzvHd35Pr9jijGoPA9D/lDjEtX74nNmyUsmnsoekESNTpObCZCEmLv+LqGHTeQkWx7X6yFlqyNXgFhBZWdVG+R5ZeC8mXMnjSrswucBJg8+vg4oP3qO8KfK7H+BLxYjc4+w5qFJ9m264DlJJza+Sn4p1KyLCv8KH+PxO12UjqEnEzX2m4stVxwxqEIvcMrlJSoHm1p1AHmP+VtdEWG3FWU6SBXV96JLJ07gOjl+FwXMfWvUjkBLn6Dru93BgePhC0NJqUJKmDiEm0lMZfR7jzk4lDWjr8wlr3Yn6exLnkwPtjvP+ZAxtA8o2PElt7DVz+PbQ2tNK7B31lBBW03pPB4Lj2Q9cRjmLmVR8bBUmD0z9SrGy156BXLbcI3IJ7XztxV4tE3rjzidAqnr/MglP6RYcJDh6HBG5u4luSA0R2JIrxLWD+WjIWAqDTbddfyLQ2VYVEuLsspaiVAIWbi4DEGon6T3MmCiSrGecV6+HlmKbxYVTZ+l0LaV0UW9m/mJdPgAPhRxHrGQyNJeqpNo8w9cHrqLSizuSKor5ufgxySeDG4ApMmvCpnVXEHSB841z+QJZb2r0e/MR8n2hAbhvZA9U8UPNpYhCOzQj4T5rkq3vLsY7pHi8tLi2Xx99yd4iMiBQ/JSMfcbOjqJ5O+HjKsXfQeT0B/MeQHYAC3l5f71dY6MLlnZUV3Emh1ythpGsIzjPiu6EZetjyqhvitxXU053cVPXt7rQJxmg6tUBvOdZ/t2gieWM/x7dyoCVss65SLS+kqkdmElaVzQ6Zy1GVfjTMZACNFDxDjjaPFZCiw6qUUcbkz7O3mG2ARiB+iqvtsCbFwPZdwNCqGmDgdbHPzIar3/d8IJmPr7b1HjzDX0oYzzPjthaKHYEFuAtpPuXooAb6mTZm1uHQYvMO0WAk"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000743 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
