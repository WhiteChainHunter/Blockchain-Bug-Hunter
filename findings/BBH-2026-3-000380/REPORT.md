# [BBH-2026-3-000380] S3 Low — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000380` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `4fb25ed209404ba0ef512e0a39a92b3455feb638e761c10e8e320fafc7fbb02a` |
| **Plaintext Size** | `1216` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000380",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1216,
  "plaintext_sha256": "4fb25ed209404ba0ef512e0a39a92b3455feb638e761c10e8e320fafc7fbb02a",
  "salt_hex": "6803ef13c040b2c3eb760d4873ed676eb5e2e3fc21c0372ada57a2fcda64e399",
  "nonce_hex": "cef6e496ece8e9593ba949a1",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000380|2027-06-23T00:00:00Z|4fb25ed209404ba0ef512e0a39a92b3455feb638e761c10e8e320fafc7fbb02a",
  "ciphertext_b64": "iJ92Et1uDiKjytIpFWRA7oySl5ikNJnPfl/usGSisxpGZ2be5NsIXhSmVAfDmfdeSp9PpfKgHUkNPUsDr9/GuJsjzsNWgia8+DHfsCli+QVgfpqKbrdxyONOpSQRhND+3cu2z3fDn0TUeagKN9Xc+aBU6ldCEGypNnHybAMpjzRSDgPzviCUHqSLxlMQ4KX9BnzHFxBftL4qEZ19knJ3fAoQc9OLLV1uj9fLGA/Q8Ul0LCWL9St03Pm2zAeZvevMMhUQdE9QdCbLApP7Odfu0ToNr+jrggD0+vi5TP9E/S0JthcFk6dqODjuhkuzDOejqjkNgYFTKWnUoUmnJiI7umWi7ZGL/TD4SfOYzwGFE6o1NkJvy5uSgqyxxYkbtU/1WwpP8cEjku3NF5U9UDUdlB5jPI2P1IsabSFnvS6MWLHvphkU5rXxqsMfMb7ac5IRgVze5JfvhY4FKnMgGAo1oBS0uOsIsaIrJMLa3nTmdKHrUDCrSCjkgIyBupaHvqBCpb8TiQA71ssA9/EJYziD9zsjKzC9SbrtE0CUAclh9H+mOlvwjXc5Vqa+9Vje1AtvkCTTnwhkhKfGDRHlQ31OXSqA1J3rQ+s4lEhbsL5LAP+ecmDP7LJ5+Sdyc49xFUKIcmdBhXc1+T/2OMV6+9oyqZNg8qaIcDFxcJ7hTbdxlTokszraTlWBuSu4AAmQl1Mzj6oLyj/r2WYhg6Z3JH6kkAXu9xRi4sGg2iC4m8iRFKgMUaZX8MDl9NDgnoKWPvA7PKSA5iNAUpSLnR25UgPTlexqvRJHZIs62HVAh1L15NhJJKQ5GIE1t9Ps9Qd1FtvGZjXqfGfeGmsCrD97a5uaCmcv8gloUo7jg+rDxBrqpim2KRaBDM0MOB/DRIzngghWDaJUujI7suGKZKYRy9PeCdBgIILs/6B7jKrJ+IIfCMHttETmYJoF1LrLGO1CQ72bGmkiG0gtLEolPurJY+nJS62E6E5yPXgN8h10wngOHfV5kTFKZyRoyI7ENNmyoIzh/XQCupdFeQ4ZQ4vu4DhB0qfEKRPTrgR/3ipQAi0XqjD1aO+zuRYbmleb8c7j8MD2eOvUpfcmyy7d55LaYHS5ZFPD3gnGm5xtOS/V104y0FL6m3VUFnpKlbdD/6sRrVr5m7U+hoDn+G706jvTdSL3tUoo5Smy5DfWhzg/0CRTv/PcV3cFbtRcd2I0jq45mFHQwWRcgn7JeO5lR/nuy9SNhxlSumZCElvSqF+PrW4X35R2ZyyDEatkLSQt+GNAGAGJoT02lrylQk2PEwotYQgZ/iPFfvgNH8Es0gbokh/JwXQkIp5x8hi086GQWpP0XZXvi4tC2ireRN86odVz0nbqx0wkyCXd3lV7f31UGV77ewB7kO14pszM9PRYBibPVVR8URPy7bVW7ZPwXv7cZqY6XKGa95AYNVhrxjSAmq7ku99Sgs287kkMycAaqlEhXAOnnrg87gwaBau+Pk+wWwnVAym9trTXHi8MPRW4G71/tq1PtR3KcOj2NUIp6I5JAwWan+W4/hWJ4trVhTSBeNRlEBj4IdzH00zluMKkEdb1YXTc6ORbuw/9mnlH64SLtb2Om4mu18QUWnMCYlgmEuQj9SMbS+Bq6Z3+bcpOhjLqXRM="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000380 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
