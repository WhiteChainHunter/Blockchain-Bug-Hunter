# [BBH-2026-3-000781] S3 Low — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000781` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `8099bddbfebe1e925fdc16e33eba74829011d915a86105a8079168df50113200` |
| **Plaintext Size** | `1390` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000781",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1390,
  "plaintext_sha256": "8099bddbfebe1e925fdc16e33eba74829011d915a86105a8079168df50113200",
  "salt_hex": "b310c30ec9773558af552e94cfbaa8745a3257e4114ec8a54307f94dfb03e08a",
  "nonce_hex": "25d95ca68b2ce1794aa92d83",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000781|2027-01-07T00:00:00Z|8099bddbfebe1e925fdc16e33eba74829011d915a86105a8079168df50113200",
  "ciphertext_b64": "Q5G1UJzM1Wj+fIA8XXuvrxn8gX1+GDAVE2Xs3NN72tkbgYVBGkHROtiPGDya1o9+AtWY9ROTJt4B71EI7mnxqJz69/v3FOQVuKFX4zBwUil0INgtxBp/zFeUeS32FvEkVOBuIb3/WcwasdEziJtHpicicishb2J2J6oxU/ql1mzOUiMx/ZyDBWjSl+E2PGruC9+KkPlGTP2xaxeBqA8u8RfwB29/ISYcx+e9ZC/91R879JXlPbRkmjDWm7NRGjxHhH3ASWMSilVH8jtx78Maop7k758SuuQSWiRXz0cdbw7K5i+uoQNJe+jY5ZSRZPA5SyHqF4ylAtT22wuc3lEAN8F+I3fSS6C/FIuQHtfW4nbHHBisQsAZSRuUQEFMhVnUdFK5g5rIfx3C0MMRJ2c/DbHpSl35x2MhuskNFrhLaXAFvGVzpwhb0rb+aobgMlpztNmW0C8GvPpiApatZBSADu33sMK6fSYyBOh+m5sNJZNRnbN7jm90OAFll1WYSXp2elMMUAAmDmT26u6h7juMCyM+Q58hYU68ssO8gkj17lRJgrJnZeo83Assje2veoc57epVoTAXiXnnszPP60kJ6fIyhUrDtCmIkOA0gcTI2zZ6vtrPYwsY74M3VSuobyT7q96daTmPqENUilHdHbx5CPWfO2W09fMhYrKVCgoPv5oe2FKYTQA2mav6ehBezWSFyzEkJj7sBNRRx21ChAUsbpqGxi5nvvvzJqOdeafG8lA4vifNQUQHJwZ4lwDWdlc2KwuMUfp5l8t7LjjwM4e7kJLj37b0SUq6JCvl49OYP0QKWk36KMmsNBx1tHAovyLgaE2/C5C87vLhlH1wWSzeFnM903eNomh1qNS4W5kmyLxl+pYa6tzFukj8Am1XoFefC0GV/yipOBHBX9LbynKYEmuwswB0vOTybiLoHEJi2YzN/oLgrkEJi6+IwUZWiHVgKSuKq3olRvHHt48uFb2uY+2m3PZU1q54CWMEVU0AepWBoMqOOgBMiN4XNNT7Ybr7VFY2kCskg4ubNDgB+EgW3rI6ugsrsN1ndsX5CYUpYhm6Z5QPsIZsyE28ESK4wQOHDrIsf4XNLpzpIdcY+/eXLFJo4/QCRnn/baQMShWCzcjgIUbKk9fVIYgHa3bmcFp6iq+c+qpHOYx9m/vCNOuru7siB4f9eWCxpbsLFwLQ0lKyoYKOIvR+ibsbdcdoGiIPO9dYMtQcQPtaY0ZjlPQTXl+m5KiRYrRjDMmX8FA6xT+Le52hqp03syonara16flkcEiJS0dcfYvk4lRymVpLzbFXByZmkBLV6iTXQyNzAuOd9t4wHvxS5TCkAv2NpQdHlbdsBhjupaI1+3hPs4iYObYs1Nic/mhWUxnLuglDZfpbdNxWActBBAidw3gfI2byeTXX/77ixBY4w0dbk55vzglqnoBhMGwsf2hP/o/0DZ3DFGB3rbtN9by2f4mIQUy47DUvoA3iEqGF3xBUSueIAHpqr0u6NGNJM6FkGmM75QgDxxQXQb9O03hOTRGKx2EDlTayhc/W1yUrbXDVf3IewpbCKPhHuas0v8vQJiXUdiLsF0p3DjqXQr8Vwi1V4iL/AHpPZ1wDztI3qZFN2Bzihibo3uDKyqPvyv6QA0nobRdoB7/ggxd2uHbMX/MnjnY15Wmb1uKbR27Jplq6+y1eLoNFXptYKwGWRsX/8qbE0EuaiQNpbl/4RLsY6vlRU5iFxuDCIuTbuqPwQ4DynYLHwcWQwBZvv1VMkJvfzlaeic8cxlfGSzjhSgi3Pv/PCux5gNkWS4yPfzfKeAeiW6IfmTkWi6FKHF2qCKxMJ/+9/1HUctr2PpfMAnwDORwgVZzobPeuvKsXcg74fld1Vk0="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000781 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
