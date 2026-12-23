# [BBH-2026-3-000577] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000577` |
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
| **Plaintext Commitment (`SHA-256`)** | `ec340d0f04461ae516a314b303108965d661553ca0a302852387797378a92171` |
| **Plaintext Size** | `1184` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000577",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1184,
  "plaintext_sha256": "ec340d0f04461ae516a314b303108965d661553ca0a302852387797378a92171",
  "salt_hex": "143563a5fb8a67638fa6c9fc843837fddbbe93be7dfaf69fd0c9bebc18d6c6d5",
  "nonce_hex": "e2241b56fb2ba23c806ba2e0",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000577|2027-06-23T00:00:00Z|ec340d0f04461ae516a314b303108965d661553ca0a302852387797378a92171",
  "ciphertext_b64": "Y94oSxn8/H7UotFbDZOV2nPkHcQr2Qm022MIpBcIHE7B+u1N5XjlzzUvfFfGlaDy36uKyVBJ36pudw8ZvmzcyZFlNbltL58j4zpF+vuBlvtOlzCIvSgLyAimyUlq1cDIhslIaJIxHh1tFKesorjZTRxVrOxvuMgo+8sawKRDoG/p+fqOmVRuFsfCJZdNAsSI2Uz6EBTV0hzbIz2fOWL4Kd2ic7fL4yWtKUCGeR1Vtmv88DSHEZw5cuVZUQQPIr7JDvIzpyDnXV2kFSnfNnETyw/fgcipE8/Ucg9EEbd4InRiFinW0IPh+Xek8XZZYAvAC7TJZFx6GdzkHHujRZxAajOXUz8Q1wJ3aIxQhoYrAaV2ouJbHoZFbgkuv6UD2Bty4JqGiteFh53lsT0f2enLyywM9eDD1hR1P6NANT9lb9uxpHycqs8h8xMDaM6hrTBf2053xgpdOmXHotvgHpAUXBqoc8UYveefhnvZ5HIg2MygXrWuH5O65p+g9YNk7smeAOkp5yXFR9TKEgDjjNGX1pV8OYQEgc2DTh1AWFgEpfZuuZLJFIPQNDCCjkJKRfWZF9GyCkAvCPqfop0C3vtMFBiAyEAHp9T1mki3bSxf2A4kxDCW3eKCRo5y9OBhoD+c2P5WdBbLdc4eZ32wa3tT5yIt+d82HCOdjePo3V+5vg73ICrZp98XPARJTp6QiAwf/EdgBKo+MMIWyMVgqfdRs7e+OqSx8nlmk2jmwt7vxsBbECIWtWgbntiYNxSQlFl9VSGeIHa1JqB9kXKcaL95sgocsxjSPuVe/NxeB0ERgSudKQrB/ggJPK5fOB5WlkaAaBqblr66GFrhUwmLvmFYf5isXLtBComm5wkd3XIRqM7N4IfXGIOhqU4SJCLbNDidvfw3uOB9JxNxEmjUYk312Yf4tTHZFgS6pR3q2CakjpyDDmVDhMeDo8lzORSA0lMa2tg1Pv0cu4E2IV06+S2mloaZyll+bzwzfMU9+20MinDgWVecJUbXY+d+DZyKPfVKfJlP6R6miYEXz7U/izhDrLlGnFRr+j/4bsxiLFgtYwGM6V50CJ7vKaUPNvVNBabunWIpKGOThB4EtglqThAZqiHSAM5iQ0yMobYnAM+IqT8DrQRAqoL+oUEg+V8B1Re619l0jfdEuuuhI9mCy309e75hKT7ZK7qUrjj5vq9UEapWN/3GciU4UAvhM42K1DpD2Z5qYBEirp5UUALoEoXyySI1UXT8zKBb/rqq3AEk7Ai6mL9n/Vt+/DV6rw+gYirkHqFFOkvBec+Ksr0nIDMv67lgMtYa+PDHSxeADGiIydf3NOwVY8a/l0vTnxAkYHe2WCUzvnXWVWNT+3AVRxuwc9ak7uLPgd5sbf37rrXXyLNTh+k1UJDX9Rntx0gLih8pBSAaAECkWF2/AlcvMP9JlKwo8Caiqy3FNr1AiU/IWklXo2++5mcclgCue9kGCjT+WD3PUFxpF62DBeogM9ey7GIYWAsi7KPnr2q3zSmjEoxsnkENOhVrnCGikzsFWFx3VYS44d1do+CukzjZi6N6/S54axM4/spho5lDRMb73S93ibd2yCO8PtUUEgcwVYZb"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000577 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
