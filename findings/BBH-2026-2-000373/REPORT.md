# [BBH-2026-2-000373] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000373` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ad59541f624484c11ee4bfb73dffb82c6c153dd6fff54290d4b7bd418f913ba0` |
| **Plaintext Size** | `1297` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000373",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1297,
  "plaintext_sha256": "ad59541f624484c11ee4bfb73dffb82c6c153dd6fff54290d4b7bd418f913ba0",
  "salt_hex": "b0ad30f99d67c1c64e8fd4afe4e670703636603f0ecb99a273cb96e2734ac91c",
  "nonce_hex": "06d90738a604e00b01df62a9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000373|2027-06-23T00:00:00Z|ad59541f624484c11ee4bfb73dffb82c6c153dd6fff54290d4b7bd418f913ba0",
  "ciphertext_b64": "2a/GxstCseYAjQDM6vT25/E/C+2keqplKPa6PuSB/Jn9IRuteIBoo6cmX4F29v9FmHAodVwVV4ymHflUlAeK1frnlnUyODeo9m5GUWY8ZUqZNsv2Ur4Nh0oLGtI6pFFF1bQOU9kzNGMMcIV1XZzpmQkVxJLYnn/KY7YKD5vryOuAZcqgPuBNOwS/Yxt0k7T5Vo41LkCoeDw94wcy20Buq0vF9ZWVOliWzJH46HgfXwcMgY3ogRewqJZ9S5CiwrZtq5g5U6XPUIUryPAMCSqQU+rT7ptoBbmKl9/GFxo0osIrFuFQNldAWboZhvxwpVOIATCDQMBgMDCCdw1kpDoyGa9azpQdCZPhHlziY3pZ/gs728Hp/PPVovmAVTrW0wIL9PH7cFjn2pNEIR2OAveao20pD3fXQKf7GLvg5mamrfYz5LAJTxGwhU1BRQHoAX2FNRF1HdRuFP2C7fPUDGYSzOWgmO5AG47H9tduVVEObaQRH2oE08rJIYalYhzEVZDPTN455FgaW8bEmvNL4lhFN3wfYRLF+y397cJ8s2zmklHurj5mZrOvHAgfcMRpc/q3ykdlmxkbjqjkaKnI2sCJBWeCcyqiJOFszXdZCq8HmP3kraqxVcffdEX/nJrgxaJxIeT2fys0Uq5rrNYfUHFSU9uFIn5zqiBmLS89CcwcekWHalbWi84gKpT1k710DRrykFkMSON+FFhVsZM+sXipKEepGen6qFKgVLtVROP5EMu9QwCZOkLRZ/oQrQ/maYwJ2t1a5W0cfkEICk5po+6XS6gxFTPnX5ydJiH7/8uaGZg8pD4f0uJ7aBGx4M2Ozp5zRu4fS5/oWmLK/P28ha/4fQbKEsh9cED4OHhi/eUDXb1/siwNGVPvP6+rB98S9zV/6IW388N2E/a4DgEeWdobYNMeCZNZrvwpltBF9PnpNn1VbwxRqxI94imz6wCrAtNXjqwUlQ1EY1MpqTK1KMe1BdYNcZFzDhTZU01BeN/3jBPyFbQUxFIVz/U/28t5HEN565fW8fEmlDYzG6imTolVKC8LTyH2x95GLQN6sMREWtnel/vY6gkjRE8FgJ+kr/3rWEqA6Wsa0e7pXbH2KyjotvNrCWmyMmx36XifsMSh+i40V3YUubiRM9K5wJrOVlx/XmZuq6nGLYRoJrCX3L9EB6w5FMKDG5reureP/Ah5Qqm/hmCRn7ijllmVQGCMeXp7CmBP03oh7zOz+11uUz0EzPBoq+erCA4Kq26PxqwG8WTBdWU/IhvDJ2yb/OxUJvWGE2jWlbczcw0eRiPuunhyO6bLR+EaCh8nuVrJq2E+qqPQA4cQpLGSo2bxcMIRwiLcARBJZ5gJ/wQ4/Z2mXyTtaIkOeePHM1fN+KhyWcQXIcUBRu7J/6wW4ZR4nBUZ8V9C9gYvX3VuL6RkyKog3UQ4WOraFEWD1eSvM8Z/fY8D0Jt0dRsUHnYp8+4pBmEikwHkM/96r5hZ6/+QLoEoASskNrhLzdWGefyHpZ9eK1Ss+G59UTEuMxW+Oebu1u/dMi7K3HYFIstzazKRa84+fyYkNgjT33gJuz6oWWLyQlSB8jP2ySE466WLMFQC+LCrJ+t2mCGmJKMlgwV7h/GT9TkgdJzYMPOPbhoN87AYyc2z/T6s/dfdd58JDsXxZcrzuP2v0xSGZeVEAXYbvMcLdGWhVHzOwZYILTyIpOx/tmLGBJx3xo2V1NsOswPNNujF/R09UXSphaTh7eO0VxdwuXiP0a0="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000373 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
