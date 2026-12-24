# [BBH-2026-2-001042] S2 Medium — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001042` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ee3b3edb94c87fdb46d3af94d992cd51af7711846c8b8d44499135103ca14c87` |
| **Plaintext Size** | `1345` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001042",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1345,
  "plaintext_sha256": "ee3b3edb94c87fdb46d3af94d992cd51af7711846c8b8d44499135103ca14c87",
  "salt_hex": "0e928c3d50458023f8740770fea1566cf8f519ca9e7c0d3ba39acec84bf9b86e",
  "nonce_hex": "5985a2eebc4c5f6688f23f42",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001042|2027-01-24T00:00:00Z|ee3b3edb94c87fdb46d3af94d992cd51af7711846c8b8d44499135103ca14c87",
  "ciphertext_b64": "YIPhCtQA1DXasjBcxcFph5ICG/6AF8ZgAUfQvhAWLgbfY+NuX9RCT45Qg6j+ZM5J9c/hHRB0cnK5m2XPIYx0cOIC+71RsqnJeBH1sUTxZpb5ocLL+wfbFy0AxEnk41IWQf40ImBozHjxExpsfM4VN3MF8+neX0FWnOxd0K10agLCHgAT6vJTXl8m3DEVt+ueYINpKCjN3Q8sh4Uxtjnc5/QUXNhm/SsHoSOKqYDP21wK89wB1v+16xwpb41hBnFY3++ho3dNX59VCdp9JazMD2ludYMP7ZGBEh6ZNrk9n8tH6fqAjGLFkd8i+HTLCVWzNlJhjjskv4Z70rFhl4Ipsch0Vn7j5KqClPFq5a4xOKov9L9kTa4lK/O3KkdUY2YEnyC5yL0Ql03lfoz/yuD3XLOv0axR+1Qq9ageAKJbJS5rBG09YuEHshsgUJhJzX3cg8Jdvo5wcUwN8AeSYNhnjsygfOBiizgEke3DLyYyaXJsKjvV86RoinAVO+UlTit9Ma+IwK9XRPGugvdY2rqdiiyMRfVlBziBCxHlTDJiPVnYIBvUYPc9B2qVpGrf1pICUQDeIAc0n7SUKzYLYadC/Gc9CZ10HPvC8UWvy3Y/FQ8hvvPFhYzGY29TS0Nmlw7K2kKfWUxHeTWxDfSniBF5Y3WUfR8vwgR7k0BiHC0KhyWD4B4EeOYAwjYtfZ3MGfBDfIhDnKvu91DpGnYvh6zrtxH/FeuO7zE525iaProeJGlVuqCX2W34BpxrKH+YahckLEylh/CTMzRbivCdhCHIZs6zl5h74tKEm5M9oFZAhz+OZjvX+mMR1TSTiKqs0XMDsKPZuNI+kieZ0BhKXyxfZJvpiziWiSeer9i0+SzjYUwyttPZIcc1SznG0Nwx3WWJgztTHqG0WxHrIGPWo9cPdFOnUrzWZ1vP1gUG8WKNl4CQEfhBcgy60s6E4sLLBHWOwmIoa5RVltdK1ETG35merVQjwj9qX1aviPIoWEf6QjWIhYsUWACA079Ii1bBx0CJT0kxRpmfQnxhL+rG9uO05dyY1LXPWWX9/0q4FSwPzDih0QK6WvaZ/iZxDeIPMDIKuUvN6kTTWTj23O8CpVftXw0zBj06PpShqB9zNXxT8yrEq+7vUykbkcsrXVSItlb6BF2iW6vtJoLGuk8Yly2/gqtuAzf1V+0JX8CHEbN3o3hQ4KStyXDp9/ulZYvacvQBePAdREEV2EaB5kNGbeTigZQDMwXwaGlzAoZok6gv2Jm2S/L5EG4DoAnUTodZ1YOO3me/y0KP+AbFNhFgXF9Dd5EO9OuQcIrrD6Q8s+9oaPmPtv5uvnkdTunspFeD3BzZdj26pZguqKCgf9+/yQlqGF94P+MHtUaimlL4rML131jXTgcjFe/blFfD1Q87PhJXINEV+L/Czr2Sn3i93Xx1kJ6K4b4VMZJShbGLiffBlg3riq2NaVxqdGP9oO8UDuKfUIkE70bN4rkJ/LJutbhOZnGhzoTzsAi6uEnVBVDlIsx+tbBwmCj9aqCmJK/qLIV0ByKGBE33H04orY8O056MyyuHfd9KiAifTPfPSkUTNm/Co7F+N8MMS0KvdllifUW+PW+IsV5owAPoj3gHm0XoK9MCCRmK0iSjXRLOFOe5Yi0qUz3SYr0Nil4eqPxTzOKc4B7UoPsT0LPZdzkzcvu8Oi6FkQTQjX1AQ2GHoKxDe2ClPJAhAbOTYloO0EKkAOkjrZhg3dr+N35XYuwAlvgoq9YkPRcDy4M7QGw5e7jCn56z/9m/a0tO8Iq9He7dd02jvUdTFLDCqju5AL0R++tDFic="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001042 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
