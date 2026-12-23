# [BBH-2026-4-000543] S4 Info — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000543` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `AVL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `447237a3eee49e641b8f4f33dee42434cd18df88457da4367df890e03c429a2a` |
| **Plaintext Size** | `1368` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000543",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1368,
  "plaintext_sha256": "447237a3eee49e641b8f4f33dee42434cd18df88457da4367df890e03c429a2a",
  "salt_hex": "906b002c009c31cd2f9197971624608411bf137cf4f482d626b42605c1d252cb",
  "nonce_hex": "b64fae0f07451c23fa8e4bb4",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000543|2027-06-23T00:00:00Z|447237a3eee49e641b8f4f33dee42434cd18df88457da4367df890e03c429a2a",
  "ciphertext_b64": "rKLX4s552qR5KjKvRswaeUbzvbaHWI4hTn7bjFIAInXockWFxkUSLrM37QGUq8sXu2DjxzIj3MEvv9GPFwbdVQ+VKIXyKIhicu9I04kD/6kO4+d9YchhTmUamGdIgjWtZI1s7cTefUYiiSwljgv1VeTd1v257S5iTFlTNqQDt4ysLlp0B0avIOw7dlOb+lRKPk+3KwvxZ7sQwrBHisXJ+m7PwXYoMHAEZDGfSHXZn2fNvxtcjzPZEARXrZomLPG73mJaWlpSezjh3gSkdcSMvH7wDKBfnK25B890qN/GV954eyejNfG+khkeuHgjhO6yLurOa5I/bra2j77HHM4zoY9316f3tF+4L80jzp8ECh4SOW6WauyA0Hu4XNxXCTGyrNyshtjpIaJ8BtQAtHEN0yVXszhjZarBHG69mYOXT3NitJQ+juHlNIHq5a5S9QUjaVAliA6vHdJzgFQ1MewZ6a/0LZZILX1P3ZOSZI41/lX2rHO25z0Csi/u0tnHLvG8m6rebENtgkwYj2WNZsrujdz1e96E+N+3hmSo0GKx82uu9ZsnnZw3kHA4XyxmeBG8Eg+hzaEHm+Qdoj90EVydZqaUTWoe2CMGPqjk41khcVGlr312jfs/Yw5XR1O5SRZ+v5wX6JSb7moxLUoJo3vz7+7glmWbG+4iJ+1tTwd/G8+jX3MkWNNvp4RwaDqESAONydFqqTr6UqI1EMEydjT8Deegw+mCiDmgfkMUmbBv18rN3ZmL30n2zDyoZWuSBdHBXLbxJN8cDhxzHREKNahvtIIyWvqJ09LIomF/pVcWfKGOr4VWfw2cNZzuCzdvQeAyl/bAM7u7WKMadV1wZynraOENN5RiFaTlWwPy6YxZ9ccigILflBPGYfO1XkaqAZXsld44qDMaqaJGPrwXYbSAVgpMDlgoCQD8o5ZbmmIRPErHBGDAjy70egxt6MjrVameEpFXH1UzfGXL1SflNq6aRplnRohEvffz1j+fhrUW5IIMebZF5rc8hdBJHd/r6Qv+fHhYGgyDDimUtm0U/8YRJ2MuAFkV5ITekYIJEb0cEO9uzlCNT42MJ85PUnju9heHRfre1GLRHySC1M4F6P0EPzi3CYhpfpNc0es5KRAI1f42/jkBQMQdlt/+QrZAKoLX/blJ6W/hRYnXlPRKA2XkANKSTXCRZ/GR/Bo0R1PQAcIra/7AeRDPZdJcBPM1FdVjY7vBODdxgJByJrkeWjzTMPCxaxdnQpc2VvVMztx7GvZP/D4Xs6LUE6JNkGtm5iNqfGAbUR5Q9iONRoQeLX4BtYjNYXz/naO5yhySirEwObf/y5doCQFBUbqHTSW7bZ0eHU4JoEntDe3aerozADYAreusVcEf/v2bPz3PplFVc4rl7kt6q0UVxlKLbs4dJB9WLIU8Zktih3n2Nzh7JHTrcs0PziNRACCz9gjXBJNan+waoFFHcXvryqdGf4Il5O2uE7ejMrgo6ZGup8igDQCrIYmiW3y+Sho93Sca13XlAHg2+HAfae85KuTgoUlyQm9vHnbYVro6y8kym6yx4JbjBhZL7O6Z+8Qi0W9d4wR9FMsj2AsGrWc1e+1K2DuluG7pFHAxSTHui1atBU5wFn7+ddwz1l78gQq/mrnMcqcYs0qMALc1epfXKdU74fLepssJewu/lE2cIQY43tPzHiGBTXOPv2USpAMBlln8t5oOSzN6K4Etw0f71Kn8vZpiFTeXM8jC3+NqpK5d7udOHUgvPwh1DuOGapPRYsg/PetKsNBOe/5m9bdwSL/lvflWi7AatPLxDB30oXMQBm2oe4uDmPzzm1fOERBk41KneYS3gQ/IKHsHY5KfjQ=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000543 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
