# [BBH-2026-3-000523] S3 Low — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000523` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `1c6545b26a28d4e900bf2667ce1fdb01fd985740419506825aef905dcd617c9f` |
| **Plaintext Size** | `1237` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000523",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1237,
  "plaintext_sha256": "1c6545b26a28d4e900bf2667ce1fdb01fd985740419506825aef905dcd617c9f",
  "salt_hex": "5d0e1256b6913c4485437829fe715b1400e11a6a578392585b342fe4e849ea8d",
  "nonce_hex": "4444c20ea440280684297d26",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000523|2027-06-23T00:00:00Z|1c6545b26a28d4e900bf2667ce1fdb01fd985740419506825aef905dcd617c9f",
  "ciphertext_b64": "19seSzONdyd1itNsa195fTzT3Au/8FbVxXfpwl23+zWcH4h/zPOnILqEvri6DALyc3l9X/r4unTk+IS1bHi53igFgWa7Ft3Lr3HR1n5OWZpxb1ZbMtfYOW6OBYWJn4A9zPLnxCmBua2okdeHWG9xFmnPYPmRw4esPsuOMHsw5cZGTb/4j9kVHeBThPCm/By+zqsB6xc4iSDj/y7PJviWOOfys61ywY0uMVoSmq1k4l1XR1ypqpEAe7G0V9NQ4u1C9FKrY8EQ0OQfWpJwNoAW054Uzv/tcuqt+cutUX6UGoJ9QzYHvZ/HDxHM9rFybDGdTUAWPIgH/YPnK+2qnTlpSXvWy2/5Hepbq3u9U4dTzYU56zVYHVByyiFG4IXw+cau7obZYIQ9eSizpGlZlIop00T1wXc0FzL4KYdDRBUnpbiOAlSo2Y9tjBbN+nkGrXvzx7V9a40ZPtp491SBOzCXIKRkLfPmUfgP2fHPrskO38ziBa7UUQY23Z2XOm698+cbrnCyBY7sKOUJgeTFk3c+oKODZ+Qb88JTCFgpqvnFVvoZWa7t5goYiPIm6g5gkOUOXGvN88pxULgfbQ0au6ysX2XhIcB8XTtP/8E1MA/yXQuhbGA0Uq0rBNZqUBkGS8OY2C58mBOZQrvYp1qLXDV29j6y85YmE80JPtMPbYfNEMJUx3NEzEZ3HX8/f/bGi4iiIdfONnQF5kqM5ucH8+YsJktL+q3fQ1asz2mUffB3tg3NJGE93+TGQh5uHBLEWAhzLQalCNeiLU/dh0AHpBYVfiEO39DktkJ66Znx4voA6PwvsYjz74eoWU36H1bUe/DUUk6qC6OFZfxAkFZrplKfSolkXeMWmsUepo0Juz7Kwj6VKFx79rIlM+WWyuQXA6/mq11VlKpkTt/0vkykWdlmGY2/R5EDqaoNJClAdsRhbyXIMcY8T8OB4SOU6euVwXlRSRQ/OqYFsUGywmhEPn8IV8ABta7duW+AssQeuBPh7ZeT6zhR1RuQPWCVvqABkREvkSd3ZUpjA317u0LuXg5axaOK4uUGm1coD8KW5AKBiwBL2vJ0wt7qKt6w4KUz4tP8qMqCGA3vZssSowTaz1bJoMdOTSMn0QY/CjuZ+FKPDUZtg8XKz07LSgaE7wSbmsNUQXFigU8HQ+J+9go5FbOuEVKfO0ggjX+SCBK5jDJ/8Zga7BfFob2Q07mdcCp6da2zXkozH0jFBt7+h5GYDMHaLINssyZLYvM4x1yi66fNpUzDBXWTFS5Io2hKWadjA8EJ8H1U3MJFjVAf3ioRNCzKVpjhSCBUC701fsrisBmNAqTc8dyB6nk5Cc0caOCXXu4HI/E1QTHEEfw766URIFymykqbDbjfe3KdfaNK7C+qchLCBiv7IUExlPsA7E0ql/L77zJuvYclcOH0Fcc7W0WQvy8sZEEIuUMDiDH+JNBVULO9FNgm3ZPJIpDPtVRxptltPI+jGbLX7tO35FL0GLxkvV68+OCTRX3hMN2KjzwKttdxU+7Od3eAm9ZSUbEpkT3kO62E1C+qQRuhtxKB+Kd40xN6WLEd9HrjeGqHBmW1Q62zMc6tA9zsvMGerN1zPqUuWo6OH/6qkkEVWrgYY8yYvzG+r9OaNTteKqAq9VcLlT6o9G9NugJEwq44iEQCVyS9zRktmPI="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000523 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
