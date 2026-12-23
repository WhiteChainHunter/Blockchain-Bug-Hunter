# [BBH-2026-3-000751] S3 Low — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000751` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `9383385c606900095d02bbc1cd3f91b5e5959aa43f2f729d93bb206252071f44` |
| **Plaintext Size** | `1189` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000751",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1189,
  "plaintext_sha256": "9383385c606900095d02bbc1cd3f91b5e5959aa43f2f729d93bb206252071f44",
  "salt_hex": "4bfbe6786f60c5230e0d2c43a62c13167defbfe25502c35b555effe87d07f73e",
  "nonce_hex": "3e30fdb3ba830ce9a4e81471",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000751|2027-01-07T00:00:00Z|9383385c606900095d02bbc1cd3f91b5e5959aa43f2f729d93bb206252071f44",
  "ciphertext_b64": "+pUyVp8in7NyNCgftFcX4jNAgd5spaIkBylyGtfIb962bpiCQZ/ZDybLC36KAVuJi43OFSyUgIqGaQEC6qieSTi9vk1MVmGVENGUmqQOmtC6Vm5xG+N9Xe/Q7dDWdLMuf9il/YsDMZte211ZBdWGPYHn47Dhkb3J0CPoo3q1uPbkRJMFJk5cl9yWN5vbJdTJvC5u1UhDHWl67AayjdSaGj51RDNIBaIn4Q2DpQB4ggG52BQbCqfRJAK5XGwUGdZGj8vnuX6nYXqQpuAMiJjR7kst9gcVcTYMxgdUJK0UDTipXImlNNVJ28ryoqJ1BFvE7O/TKM1tgSAzL58gjrzqZkJSY2xIT+sqM8mj+E7B3rNxE0Gl36jc5MeoM743lnHrAnT4mYRRSz6EaZgR3Awx8zWM7RphDEhXK44Kz5qXUvN4IFhEj93qyV4+qJ8hYTMtcWEdDZtBujPCxQQrJ+M6mD/9qe94Qv7sT0k1Dun3Ov8IpuvvavWFGwKUjldMgIqGtv7jHbGzehgcNViw0f/fUqYlSoZuEnU25Ek0Zo6BGj0MLVrrefLHlUfpQLG7dgbj2UxG2HJNlwuU44act4lXJiY2DUL7ERtsifeZlMEn92RzePZqRN+qi9M6umHSzDfiezRm+XlNC9jlY7kpBCyvFUppfQlgAG3qNZeqUR6B8vfn2F7UJc3zuIkSF+DgEWodLsR2r2PCosOaebvwce3Ch8XY8JemZriv999R8EI4oX7qxNrUWDj4uPjhz0oFqTOhnyAIIng9feWSIG8GN3C/hr64Opfuynj0y7ItWe6ZQG/sUrFi2O8c4F/jVLgGsS2AvsZWOxoXCDTEc8atzAJZWuWPEfi7fWiTeehKBtncGG6HtiD//DFamDh5hrHmSS/GZDS5RfdrJMpS5wApb9x6bEQE+3DulzwgKjNvJI9JB8EoO1m/O8IiSq7VJt4giFtVxk4VXs73YJKLlCdjd+K8fddwV4ct+EBu9Ukgn9BrHz64cj/OoWmqLKksdYdiAC+XrNqfzbO6zq0p7GB4vDICmogd/YT23Kqk0eh/zl/Xs5ufY+sZrampJJZWRsPaj8QPfrK2CKwqqIkD4D2FyHG35fjrLZL2nxmSSemc/Mik4GH195WQIu7yQ6Al3nc/eNRISEqAwSbS0td6viojJCZp5qhOXELNeD62j38YHYQfO+Q4OiMl86IxG9m9ofQBJWBWwglk4tI5bhshpkku7S/uAFesYgJ192VlRFM56rFSIwQtS4alfGhD1sqhTT/PKGz5qdPsIV5sgzGej8Bn8+RRha1RAmOwAiiR3bMDx8Y3iISh0pZ42oT2iAjgDo+rBOyel8GA6qlWNNmtSmRcX4yvmhcW8YUpymprpGLbsOrlyHKVoLF3KySsPNG+ZFbRRToq23UXSrvs9IYkErCyyfi7s4WFiExzkkP5Gdq76uym6MzqkXfUex+b992cw/wdchiEwBuxjmxdkNE3Y+yw6XYydDWwJoGlvhn/hO+iEWswp1R5+S9LPHIUhFHSHSze3wiKdWhBBvMr1J8JsdfTnJav+nQGzWW440PDGffN9LtyV64O1YVTn7c6cX4EvFe0c9zFdLvTGKA="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000751 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
