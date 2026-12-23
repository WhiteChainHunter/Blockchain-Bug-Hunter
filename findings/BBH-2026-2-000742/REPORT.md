# [BBH-2026-2-000742] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000742` |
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
| **Plaintext Commitment (`SHA-256`)** | `2cdca7ae704462ffa3b66ffb5fa175f9e968c5dda74d6f7bd21f899cc00b3a84` |
| **Plaintext Size** | `1530` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000742",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1530,
  "plaintext_sha256": "2cdca7ae704462ffa3b66ffb5fa175f9e968c5dda74d6f7bd21f899cc00b3a84",
  "salt_hex": "ed7aaedcccdf4d32ae1178168e14824b73e80ae8d8788039e23eb6acfaaeef95",
  "nonce_hex": "57aa0724568e70a29e14bb5c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000742|2027-01-07T00:00:00Z|2cdca7ae704462ffa3b66ffb5fa175f9e968c5dda74d6f7bd21f899cc00b3a84",
  "ciphertext_b64": "agyfsjILDadH/bY3h1JF2kgRR7o3WNYxqc9E9Ispy+6Hbjm4aT6OLVUufE7WPCLOFJgZCuPaB9bbaPoDF5y+cTr8R2Bg4Ff+Ul6QC31sdQORkjWdzEj45BapLURzaX2S0esWEqQSo/Qcxoc4ydj7MULbRiZ6uaTQmKXw8AG6p1CC5g2ZwdqD25fyb9+XZl6kLpSORtMGp08Az2oUDPkLeHRO+YOuBTaf3PFzVXa0RNTSVii2gcvAtwAGgPzbSDZ6LFz5sNvAteKsssEK+w5jP1YcJXgAxIlxGb76EyZRuornUMUFssmlj7Zyu8xaSXJuAadajNd8iwyHxgvbbXs+UGlFdF4TqYU2UQCQw5BtY/Fr3EfOog5MOq4cgM6GWa+6yC/AOkzuz3VXPRTDCoi64wBB3+45JLQ2nNVn8SaDPCicVtGs6wHo/IwnxVfnUN5lvaXU+9jOjaKAXPEOW7SjaU90UyBrlb/almTqsPJ7Qxt2MuLXKwhGyxSYHvE1EcFcfDxDa5YdtoTHLNKvxpCEL9HcRopxiHXemvIAd0YcETy93MQoVgbvy8bUzRVPkAiYApsnbBqnloHcuaAYxiLAid3OEIhPIx1HpuJZSppUrBLAm2Len4ycIMDPtuU6ry9vI4ZlkKkn4TTZRkE4OCnq1dqBmk2cILo2BkZVXrBjVLWZbZEtYbu5ZMu5ePbWvFc/gf93mlaZPJcZ4IWwqouifQihF+9TyW8VajQSGApnVTkub2cyXGuucV1BS+Rh6j3I2YaGbVtxeAmQBLTH63e3jDtA9PVInSA/G/GzagE659TrcA1mzPpX0FSuWG43DlidIY5cfFPvLFHbzc9kcqkZFMhoWnhYTZEcGSXk2xixQYkcZBT1eX+hiMEITdHIbWx8E5kCj8IBiSSOsf9EzNaFmqhdmw+oVVI8/kq/7j1CYhbM5C2PJme9KQMeXSkaCs3OoHaMaUWOuo8JZBvuKirGBiTSQcmQVtOEJQIOpXNlj7DrpMgY1yc77BwstPkrbA0XVYJnZemrvKNGEXl41hjNiWimjEHZjhtYyp9aATNguErGvQPruosihWV838gMyrUi/CcoY9oXpALMc8/LWFXqAQ2MK9RVRZpOae0YLzo6HdvP8Co7aUVkbzjG2RHU7Fi/t9sY+WoBBbS8Z6Xd1tREyWx2vnnkBgAB+0jB9CACMyVNLvLjgNjg1JdW0nd9g13Y7yH3sL7oMUu9ho8kRHQHBlIvzMNkPS5t32qiCMj+xO/LhlKD8nn3ZxdFS+PqZVFF6JvuZIw9u++hGPhISoFhz3bWz5S6AdyInGyrEILrUHVaG39dzut3AUzz4eQH0f/1lhJZ4vxMVLSdv7EihVbb0uM8BJ8o7kvmtppPGJiXiPy9U5daS8CFEPQOl+fztHq5jZW52Qq+wAoNlStNLfxqvDh0skuEvu15VRWIpRMZKmz34D2V+C/zg+Uw2Q5ASlhA+/mY6cIVr5/EloS8R/oIwBOhmoGZRp8gPc/lKTA6eE2IcKC7lRBafK8u0rWXGMSnm2ZsVCSyVlI13+sGQtywPKsv2sVDKMZwaZhm9VOdY3X3mZP1b6KlR6Cijd02QDd14ADdFyUx0qN879rPpH/IVNIczKfuTn+F91nX2OhOL5tkRv9kaVg9sKd5b2/VmnPRz4Ic03r1ZMrM9fGISelmHmNTw0L+d3qOShG0ywLK20WiFB0Q7RXsBkeY3af0Lwc1Jj6OiBDCvj9LxmlyBuP4nDOsWjJrYJAROdEehwXEG/oYQRyeAC3kTgDujYHZOGhApK9K3h/TKKCdjbXNa7dd0HhlrLq4E8ve6NHHOOLUVc0sQ66021xsTt7Qd3d/48j4xGx/ATrpQO88SKmuK4gkP7wJaU7f8TtslCJxGlVBlwtsAv1Qj9el5hujFapPpqQ7d3jFd5gZumLgfCDKlZ20Zb74FjBId6daeExqovDXUCHtTOvwkNfL1VGlALowYOzPQi+FACFJMdvNcbRQzsTBZQkVVp5UBdJVt/e4mo9Zt4VzyW02oKEygetSFxUyyxPsDN7iej60VBbLvw=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000742 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
