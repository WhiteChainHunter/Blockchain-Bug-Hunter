# [BBH-2026-3-000524] S3 Low — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000524` |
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
| **Plaintext Commitment (`SHA-256`)** | `8d0bca3b8d7e933de312eac8621d769f4cf63de5c4a390fdf0f6bb5526119185` |
| **Plaintext Size** | `1132` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000524",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1132,
  "plaintext_sha256": "8d0bca3b8d7e933de312eac8621d769f4cf63de5c4a390fdf0f6bb5526119185",
  "salt_hex": "409d944371aa3ac471aa5f33b4e45c3199e83809e74e5b2be7a9659993e0aa62",
  "nonce_hex": "4f99c54f386dc0544a250329",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000524|2027-06-23T00:00:00Z|8d0bca3b8d7e933de312eac8621d769f4cf63de5c4a390fdf0f6bb5526119185",
  "ciphertext_b64": "pOChm1QWSQWI6NXKuramGDMHHrvhUuRqJw15NxM7wDPvw0cyysemUMj+JAuzVyDNdcDhZxsH3eSXEYklF08EWWc/dkWVtLyOtPMUhPIchxPtmHk+KWh3nIp33dtlcxvWWu5Q9isEwScLFx0nLkTLlOO29kQ0wajU+vRGd90xyrUy0ZZRyLbe9BE0xFr10YvcPfPcBuynieYbYOz6yCPhiLaQTYuWUTLs5cQl6RTUPXPDrmSg562JgDD0rWERzS/kibLU2rmLgetUXnTTqeDAppVs/t8J4heFcYUnRQg6KMfKLrNqMEmfYarlNNkoddNMbMLb2Xerh7bj3m1aMG2/e42mZgKH0fMNiH8Y/sPeCKnpg30RlG7rtmJyfZvxaPhfpJ3ZwIgEP3c3EeysavZYOT0tJfqYd8IZel4EUm8CUzuHeTITxTNjtPdPMVsvEfIgdfAOGwfNg+NfPw/ZgoGtR5FRHwmt6eCOYD2Z7qrPnQWMn9wkWfVDfLFLQjczwkGafWKKpz5uR7MKicjbJ+CPnIG9T0guRKv/5Ga6pZUnIfX+XKOhspMKjdQnkeV20yKd4XJ7jSQdsTloElcCmRvD25mg2KDyQ8w79J2+ZeXwhBkeIN+TIzcHa7pJe1RKTd5JQKeJC3AgO1BVjcWw687YAfALBDoty1AieIP/ymHRxhbmmqZyKf2oxJZ9cjDKL96L0mEOm/LG845KPPB4CDn8Xdn8+yP95cuGb4VoAi8/9kGjIM3D9Iv4diWPZXCek4J8461+DHtmxMFAq3AXi8yQ/lvEvHbQ+glVu6T3GHWAtuN7QJpQCpNiD07Xa0icbilmey3nqY4qshQ9ZsTgT07sw+43T6HT47r4ZAFpODNioa8G6f7Jg60O4YlWOE+zSDpXh93Bng6sncxDWhnAnkFXydFPdsVbwOW27egOvkJj1LZ6Q3EOjOsJw68ggxlCd56fUD+sRVdl44ebcPNCLVdTphDH1DKD8XL0G0TgyG6fdprrOAEe9+FFEXKJOYON60lKaAKikBL+O7+GnzJYVICRo50dbVcjvOxbCEuarYKsg/G4YxFLYEQkwx8v3yRLEwIU6fZlPI7yqINCAuBhxx4B1/mE9yXpdGQ09X5LsS0Is0dkuZR+CXTafrGYH0anB330jMEF541/2UFKcWDvF2p5sHR+1NzQObdRaDj8/ZicwLwmEPtxfAKFmBs/8m6q0VtH37usIuOpMbAZSDs7zjB6rTwg7sYuId9uR867OLwiVa/6CzOqXkEDUHw4iX5S+88AnWCaEPwInwIjX35SYIwQkDvYeKYHci1DBa9i1IHaepxu8PcMIljW4c4lGfGRHHgTtrDypxxs04tdYrPtU66IgzJ5tqhbVz8pl+xFLPqm/A5Plf2rqIarCTcVVEMK5M/izpgmstT+/NjaVtrSgKgzqmvOXUW3nVjnCWW5DHcSAkhfvv3srF4H478RyNL7RYcnShtmFCM57OL8cDiaQOxk+Eu1Q/iOeRw6o1rZnHl0DSmUCQb96KV9EjE909A="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000524 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
