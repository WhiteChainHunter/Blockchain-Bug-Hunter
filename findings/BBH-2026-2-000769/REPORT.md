# [BBH-2026-2-000769] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000769` |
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
| **Plaintext Commitment (`SHA-256`)** | `0d6c20c07b9f96f092e99a06898405d8d5774e5285dffd1d0e20f92bc3397c5e` |
| **Plaintext Size** | `1342` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000769",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1342,
  "plaintext_sha256": "0d6c20c07b9f96f092e99a06898405d8d5774e5285dffd1d0e20f92bc3397c5e",
  "salt_hex": "07511965355e06d4bc8a52c9f464589e1cdb489a4c1e58f4a45c60ff93a70ed1",
  "nonce_hex": "094677b34a641a9a706799ba",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000769|2027-01-07T00:00:00Z|0d6c20c07b9f96f092e99a06898405d8d5774e5285dffd1d0e20f92bc3397c5e",
  "ciphertext_b64": "b4jozouJGpkrTvcl5H07BBKjW4t7+ipQpLJBs/nX7tUKa35HR+qKq+cCUYe9aff638SZT+L5MZM0bDB9uGXOfUNnWUAue/wlRHGxsni07qCUQcwMsZV9sPREVydrnFtwPT2uXO1nn0+JApepuQZizZWzhPuBEyoY8TTD1O0Edd8ZhTu/+yMUz4xmAkMW9eB3xF66rm+eLUadcPgl1ZkBwMrbMVFUaUXa51geTP8t2HeTYTNJzcUvhUOUbR1m+gVNM3pCILYH4CtmG4sbMiv2/iG92qC7rlk8yfxVrgEe7yKHS9T2EiO6uNeuqubAjp3hSlVsJkNU6obTfLinGjblJ3Lc9hx/+rdX+GKgonvgx+JRJEXuHGLgjt/qRcuKhc152ZgHdWPVexD6wBC3oY4zh0ownKIBRd7ewlcgvPb4Zb5Rn8vxOYRXXu9ofzHEFST859zjHqDhEzMDZPazcMQQVmX3kXu8loCd/8OxNc7g8uB/HvNOKKdGeQN+Gr7g6FOjno1W6sYbX+Kqj9nvWcWYa1HpynAfVOvsluMd4y41WYjwGMIqLnnwbb/0z2UtK68x3HSc48Fjhc2SBjfEIBByh1F9UMGnq2RuYCkyAmTSeQ1oPbZ7gmJqpFa6bbp9Dt3O1ZNVb/FWuz614MsDjvdPnAmyfZExOAfISbTx9ECUifB5naNXJeiSNOfuEbhUfXPOwxZLGa3H/WDWngMW1ztrV1uBMVeEiiZanySvvsJzC+hT6TOeCaUxZ4wfsje/Pc9NSjLNR167JjoyABqGEUtNMrdRxAjpQKvPnEyJ5/q8wQuLxhfP4UAxYdKcuAu1La++LTkWo8w1UmV3Yxy+ehzxArQo6mRzGz1mxZIi7KTVdDGu8jjPDSxX4o7d1vAisO0+YJdBSUvB3OIQkUGiAuyKFEzCGFmke7AyhPRZlE8QaCdR1/xkvR61ChzW+pxt2I++Y8gqLRw2yN6FLThQLfVmdemSrpnp2nvzGFKoK88A4M1Hiqx8cQSkfTGt7m/hLHxhv0545gBact7bQ0oVEC5+2KLUtym0iNsDRqRPwH+Nv4qUelLtLRo89UASLWEEJPfbU/HwKqMnG6IPQcpa/njUmnqu2T20Tc0BOH5+dfV7D74yNRg2erRms6/BT560RK0sZu25wJj+DA8QqaC0uk8IG4D1qJCYnGimGh5M9Ncq0qPJSIvYTyjMyZsy3yB6T0yszAcAcGyrR24NvWhoHG07vEbR8Ns5SJkmlBcDMdHCfFVGHZymg6J5mkdPokzXgWf2KmTp3+cNO9Yq5XXTqEnQpM6gOq+IX/ZK0u2DzdKvmiW8Il8F6MiLN9AfvW8mAtLfUnuSK9grQ0nKkq94Mr9hECOtqWO/FwTsDRw8D7ddtPJBm6cQRqmjW4mh+ikciTmA8T+SWzUpN7zADsmTl1gFR7TOyPkjzOixxS3fD6ByQQjGDWUccgAhpZTMDPcEndPo0xPPH7LpHfOYWsrlTPa2E8eOR2QBnA4AwCghmxLy669Hzoa4m7ZrFS5zZHprPmjoGq+fPJ+Wqgwa2xU2+Q35n+w+IISgBJap9ZuMCZ0vZ2S4qPBbAnREjdDNqSuwF8kPT+r++PvW4bu6oNPrlc/CuqQQ2q1wd4ldyjVJT8PrUXnJAqMYv60RqJlppS7ZUN9vzEh0JGdzSfkTojRyL9Ef+YjbvuURRySJk2cKGIsQf1kBOsmrUQ2W4FpMnj0doiIAn7vrX/eiQbfGNPX/FWiZ/+teK/KIGXQYL2R/5Cbi2qOot0h4dcRXekVOjZhYDcykVqLjrm6HT14QfwmmBwk="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000769 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
