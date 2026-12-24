# [BBH-2026-1-000984] S1 High — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000984` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `c2f0b3c8f671cabed92915238a290f65b867b9a2906fe46fa7536688b2f4fd16` |
| **Plaintext Size** | `1337` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000984",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1337,
  "plaintext_sha256": "c2f0b3c8f671cabed92915238a290f65b867b9a2906fe46fa7536688b2f4fd16",
  "salt_hex": "5c2040a313856b54e382de9a39d012253cc227f62a0dc88be203c189059ac358",
  "nonce_hex": "105ca86012985ec4bfda1eab",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000984|2027-01-24T00:00:00Z|c2f0b3c8f671cabed92915238a290f65b867b9a2906fe46fa7536688b2f4fd16",
  "ciphertext_b64": "jPPhl9IhhVsN7D+Obyx3+T4FQseMqZvCUCGG/5GbxeoUCdun9V8q59ZYDWA9Kppb8dhHrCFoU+zz6ISMnrXpxGEkfBk5hmnpSGgzwkXveQ7ax4WUPyRGMQs1A/BpuzPgVBts/MXtIvlPY4UwU8lx5pGqTFb+eh4QQqzp67H2W+TgZY+3y5CKzjEWLpALPgJYxBKInznBPY9wg9dU0YsJ7M8efaynk321q76gj8uLzxBolZcGNTOu4aVEz8HhHmF6j3PiLpnzfSCfQfI5VmKyvIBCChPGRzAiGI8O1DbDLptaM6gV9vdONMkfK8P/xGuVjTD89/t0k5qKYeEk7FRjxG9S+RnE2Y7Q4YBf2jfHnUJExkXXgTfMnp6axMMAUTuqMQGko1ICJj2SI0dr7nejNOW/xv1Gq+lhpZJo9jARJAI3W8+PdL+X2x3GmUCsCPgJm/crgQTo7Vq2culn2VZqlHQHfHrwesTmQJy+WxEO1GwNEKgVV79qeUOv+9nSEBjTD4Xc/+coaLTijwxoRQdhycXxbDuU2HAHQsku21Ovva2JXOjdCoxOj7w4tclMuwcRwYhgZRLAkBpnzsj53N0ELeZy0Mpibe/MjcWjHqGvWS+olk7wsWQxZmmJ+HFamXH7HAfZG+MfDNNoWZoxSOpAoXqbnMJoCJyVAH3RTXuVmUrCNo80fsOVa69/s1AYU2aPStXcOOvFO+f1RJEi8l6kLyPU2OWSz587T6BmbVxMA7FRp/R3bLZ7sfwa+dR3cz+ZEO/aJEMp4Hvz9zvFgrQfS+UA0savC47EmXdgIEKXOlco4MGTlN4plkqlsqKiv0xSB22QLGShK8E1PH2BXAi6j5HE7HPN4+2Z3chHPoKGAdoV+az+a8YkznHnQIcwmWwL62i0UwjxLI3H1xppaBh+FGvYtvs3s6cJOLo8qhmbdUZtPsaC8ianQ5oNe5wHYLjEe3cGACt24VbiNiQ7Jo4/XKUXuvK5xOgfyVGJXXLgvDiTW8s37+mEauXMIztbhlng+82vtpUYCMtwy/FlkR2/AMgFI7pD1wb1OvXy7CoV29a7kehkSSmIxYyWjplufW4tzcOl8ffqaaYv9F9ffRyaoR8HDsLhN+G8Ve+RXtOXWRFs7FwbDtmP9bO2EEpLZBGHGDifazPnR08NDA+l+t0Fiu0GqX8ri1/MePsagYn8IV5gnF9RuE1fv9OrOs4LrO8PZiE0JaQYfAPAGQ7GaoIufLLKaaiWUUiKU2v1zwFopmdL0+/b9hXSseEJw+Wigw/aMB5uadRVtwWpsci/9TfVesSFqNojaZc9UY1WM6CDKLb8JZ9xQa+v0BNe9GxHi2hkHzZPDpuBMwAb0ZJe6MMgrUNVmHd1xRk0e8INNEZoavCPPMr92KIkwKSGjr3tf/Vf0yHgGNUFw6nobEYf7iyhNAtp5SOl0zIrcUBk84AsRbnMQ2i64umRO/kxk6cKzM4Dzc8do5M+gtnFWf7Qziwd7cWnE8Y5kDyAEPJJmwG8/HXy+VDBmqj89fdYlNBTXbNreRMfN9VXdlTRW4MOWUawl5UiNtGMnOCMDvPNehoxsMjngOCXI14Tg1Cll++iLBYzn+l7oo36d42KafeXt/RjcixoMMP8WHYLpi6wJW0crYp0eFsx3rz15sVDnYiSSrmcnjNBv645aUl04QBxMaoqmxRmtGKLEj5CCHauwqDRKoyAefMQIQqorGeo63Y8PzokT+H7nKQydDmZe0bcxV/1Nb+Rot3XR1+rTLXgoqUgS6ZJM0KXxeaJuDntMuaYZh2qBM/rQTf5DKgB"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000984 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
