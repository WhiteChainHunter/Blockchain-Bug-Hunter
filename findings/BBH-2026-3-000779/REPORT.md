# [BBH-2026-3-000779] S3 Low — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000779` |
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
| **Plaintext Commitment (`SHA-256`)** | `8bcf23d7508e186994ee475d50ada3bbe184ac8b14bc0f958181d81375ca5dd7` |
| **Plaintext Size** | `1291` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000779",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1291,
  "plaintext_sha256": "8bcf23d7508e186994ee475d50ada3bbe184ac8b14bc0f958181d81375ca5dd7",
  "salt_hex": "a33eefb70ad8cfb564d1f1734c6621f2c1ec3d772368d9f655ea070dd1c80312",
  "nonce_hex": "cfbe2a897ae65b7b33530284",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000779|2027-01-07T00:00:00Z|8bcf23d7508e186994ee475d50ada3bbe184ac8b14bc0f958181d81375ca5dd7",
  "ciphertext_b64": "UTX+T6KGl4MZyhNb9jhFwjB9EL4CD2CU+5ZPwmf7W+thumooFBpGfhwT83up40n919kb9YZ65Get47I6b1qjizto7Bw4Xca/HCfSiAUYVuYbPLwJaRaLq4bLS9rgtKSdSQU+GLAFbxj94Z3VZnRKXNlnVu7v3Va3VxzyKvSCLwuO5Q42C6q2uleXdaCVWAF5W/S2auCa2zQbXLs7RoNTqhewWQDd5gNVl3IvchlfQEVLxAIn/fDjWCfDavZH2zXCTSfFdovd4ggOZMuxy+1laHR2Qt4BdGgzy5oLG3ylgHvmByUe0ipGDCJ0w/Xm+ab0t/QvgB8o0ZdXDyUfmgXitlW+SOtGpGUnl7ftrRz6gv2vUfuAoLWAq0VQNdH6Nm2X6VUnk1ZBdg/VXaHNwYhF5abPrHFAFm0cGim9QZ5r94c0GW3ApthQfXrrhJQeS6rlQSKXmkFWef7/1HR/di6NhjhLvBI8wT8tZKIo7Cd01C7EGOAGjjklTdjyrD5zVlhObK9vxjr601tVmkxDIIvmJls5oJLp0NcpvC6SpIWV0Koo5bXsLLbQYH8D7PB1pKSZhTQ1U+PU4aciXZCzpG+dFH20xqXd3264Wxjh+9YkXN10KrLFmp+hqLiVAXtk0uZB+emmJNv0pi1V8efDayEFzQ20EIPC2JxbeITBRw4wKVCdssCqFIk66ZDChF9yW5MNjuffy7lZxAQMyJatfokqoPjegvQWJcQmFt+L0DflwQOI/FvfRbjsCRvPrHpP68gB6Mu2Zj2WgpSe1yWbwLdCu5gtVeL6wyn9BRAEI8ydW4WiQ7cp2GpA2Z5PxYFz8OYUZLl57UgmSUA5rmoxNbyoi52cAv8UTCe2ALswO2p+S+J91LNMCRsav5nt/8er6J3y1JxPeFFmMIUQZszWgkqoOXfECK0DCtXWwUMV0mqqBPiR9O7xg7uZkULOAu82UEmS0dmx21WbuoLBMZRTbR+wSJkmX5CoalkkoauRL3HNtvb63wAB0lWW6P8w5plY8kFf32xRzGQ7UWRgAluxElYBthGEVyZJ6nei6B8RIkiEUz8uFOxiyWCnH2SmvsU/js/OPC2GbxKLHbt68kvjXioPLLBa5vNuyIdQ26W9R4cIqyHTxA0zC/4YYV2x+8l1kFy73M3DA4ltyAXakopjHoNSfHmh93iLyY/sQFHtD/D222uDKBdlEJY8YvrkfGRp4V4uUrqvRJ8h+Muu3ddcUGU0aN9GALmqH96bO0BmGr452LRPQvvD8v+VvC9IPLDRrwlTw4Btjqfw7nlA/j3iJFLE8VMm9M4u6nQZ+AsDNjGMbMHLqn4TxmQUQN+ftDp1aE/1N6h6gPRL/ExIhsAmMkWLv9ZdeGpZxhNMgV5Rt9jHlDkKKeh0v0s3CqSsSOLjKwrsnbR/myo7H/2r8d3Chp3eR9gbcBRSYco5mloxrAwXVo5rjUvKd3s0qpqaY2pscJTx6fWwWQ87fLOcTgu9LAGYyXn7wbtmxE/PnebSgMdA0EALrDywuirwdHsrJYPh9ggZk6qrVPGH785DIRYhRCj3FKzD+6ynuChDmdt4U9FCqYM5SunB66J1YcCSF0upXA6ZUHu9uM6LbmWtQJxZnMdnyj3rGNH2YliDo08FTpbsup4w2dL8ykO5Xc0I3v62ozBHXMkW2sTumX+OJgrfKkBqIlu+eFOXVPEZvbMMAE+hLayHSlGd8DOLPQiJw06yoQZRgTOeK5fIqV2klXQ="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000779 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
