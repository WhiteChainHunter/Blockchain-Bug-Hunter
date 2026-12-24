# [BBH-2026-2-000997] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000997` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nexa/nexa](https://gitlab.com/nexa/nexa) |
| **Pinned Commit** | `da0262d4297a7c10595e985b4e7c4f7ba0178f3e` (`dev (tailstorm-k40)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md channel (pending send) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEXA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f766e7eb67d749b7b6f508979d9816076276bf65be131e30856f76635570c4dd` |
| **Plaintext Size** | `1434` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000997",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1434,
  "plaintext_sha256": "f766e7eb67d749b7b6f508979d9816076276bf65be131e30856f76635570c4dd",
  "salt_hex": "b46a2cde5635173f93de820ceef8663af5210d6f5c2ebc3894a8445676a25dcc",
  "nonce_hex": "7d8ef9c60cd06767790d9989",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000997|2027-01-24T00:00:00Z|f766e7eb67d749b7b6f508979d9816076276bf65be131e30856f76635570c4dd",
  "ciphertext_b64": "0khq9tJr5xnhCHI/q+XETlNA2cXrNSHADtpZEdjKvVdWqH3NWnmXulG+iPnYhtGon6HmeZUAZqitoBhPlKr/LBvCaTS+bnRUAuf9F1XR+IJfzqCJEHf2Um7tApcbXWAMC+tMWw5JUVzmlTw6eMzy5LXFJxwvASzIufa0/HVLKZczmeRE/vgWo/4ByXGF+uAPEgkYU1AbUv/nxguG0CqujtXoPpAz4uSMWHN0NR9RqgVDRx9qUd4GY349Watp2vNqEqanpeMl8POqlScg9OXQ17Sclv0NzYRAKNThgIANxaznAl65TSjEOVumZohi7tYc6FWtd8nIjRhgekj5y979FSjFw3XDzN3Vl6BRxiDROeg7IbiGax2AK7/8vjQFnqROGUDDzYnpfRN2ZvFeqk/d1wqy+PN/z6RxhiZP2g8bcCbUMYvgB7o3AWy4MlgtnnWltcbmM2pHyppEeZgOrPkxxcG+WX3kPLUrobcTQmpsCydEIZwOYodnosKfiYJTSOdcDvpUvvXNQc386jbtPt/bGEqKFXOq33TZji0hHL1yFCKqIu6Syv6Ss7dkVlXLgPoaKsI6iPbBYoa7rroxNl0PEMlksVyAkngn4DIz7eEhjIY0yTBXX9fIA3NNNLc6jgODY1fWnz/ZXgcKzd5i7LOlcAtyNAWucHUJWYj6VpAwM4EVVVcuYopN8OyVf681ZcVS28ljvkKULSSBaYo6qZsziJreZDxk7xTYPXE3+S0PtRd97srBLh94FYnFRZQSSl5MbaFMF5iced6qvu5h6t+VqKIynf/8/NLmhwSxSj8FXeFVOBVJ2tLEfLTOKC52gOqHsndQkKS8uLXDjMXJdymFq8I6q4lb29Ykh49UjCPHvLxCFP8Bacvzd+oiBsn4p2pRTNxExbAA9gxuMp+xre9ZTETEnmYRPmmGqmPBNuLuonG3FppEa3sJZUL6V5tZZ8DrTBQET8xtPdnifFR3lo30W+j3nyUUMqR1Zo29uHReQBSCzmiNwmj9L2eaVQfbS4ITz1KkIgWme/UQK34uhMC4obweUbXvZzG/rktnqcgV8mZISyFwnJ5NDyfp15+JRXrOsU8JncE3hZwXpVN3jrxg0RkTcFSETN7zybjUW7qNIsKEcPyUEtWeB2QiP25i3eurYY6uQ39XCIdrHoZIs078azUpTx3pErz3fMJYQzHIdryu0eH5wy0T4eGRiKT5aiWeujKWRnS9a/Pm1tyooVZCZ8r5C3SN7M7q3t7BVNvLkqEaiEisyQsSm1QobW/hqHiKoBSZ+CuyTbto+XYZLkoP6QUhWpiFGiftMk1/+YIAXygPVO63UZ6wbw1fME8hAR2WRxwUYIIKJVfwYTZWQJVyEJ+kpStEG1pT3IwZf4B4KwnHIlVv3MrzjvsS0j0FG7j5Je9Q/DcA1fDBE7gQoYwVtt4URoMSL2NNU6vBWgOWvWIqaEcSfC8ytS3wko0tjDcVoPFD4a7xMVycvpje3vd3XP7F6QIv7B+DkcRvnT/QaqdZ/mLkxJOpTeb06oYSPXlxgaZRx2CdFwg4z/+h6dTs2YTmUrOzg2Cet3tBA19ty49PCDVYjPXRy196gg03T4aDmr11pYRDNKNCSkAAXNVmPDIARQ2JRx/j29m84+vXie0CgAx0ocsfKQ6W0/WLVTeNErfD2cVUK/23lHgbun0Vler/6//qHx6OM+0gOt+Ac74rB2KnBJq9PaK1SDHlLfufwhAmCWYWq//WvNaSmgn/cCMpuLHXnoaHpXkVyG0RV2EQAE4Sv6ZHCyBWZ9UiOz3s9Xh2x1OmTSd4kyVfdGZEIt811+g5XMFB6iH6vCBWkjgjuu4SYIAB6wgolianLu1crcRDgsiIP2BQn0CrjElezyGKZ66MkRG+zyH8j1U98NB3zLJbDxWHbQDF1aD45CyLSgirQzvoWa1QUw=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000997 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
