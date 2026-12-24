# [BBH-2026-1-001033] S1 High — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001033` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `d65ee29d8a3a4f3ac68c80a98266cbbc31adce9bf27808e462c4e8bbebf75170` |
| **Plaintext Size** | `1443` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001033",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1443,
  "plaintext_sha256": "d65ee29d8a3a4f3ac68c80a98266cbbc31adce9bf27808e462c4e8bbebf75170",
  "salt_hex": "76696c2213e2f6284149ea761ca943fd30b81eba07e468668363bbdd28ddac15",
  "nonce_hex": "4d86fc4f6e32a19dd0746402",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001033|2027-01-24T00:00:00Z|d65ee29d8a3a4f3ac68c80a98266cbbc31adce9bf27808e462c4e8bbebf75170",
  "ciphertext_b64": "khc3GrcT4N56WTdH8GdpC6kQsMTNpMlFLb8dkS1AK3U4zYLjLGMKJryVPaBQ6kJRmJ9AmdiSKaMPEtizUYf6pEzTUHeK/r/RAoVnbKd0fn2XAXluBgqa++c2Zf3wX2ChE3OLcCBB0OUIRIdzNv6//e510ieEc3jLrPa3g/apa5/F2t6vFILSYDZAMv+0pB8ggr+4kDE3FcScoDHbfcHDcWNv+kS2xTOXXOhDpyePz6NPZhZG+ONqz/DyfIqzjW2cnVqHkqomNIltgBgsr0UTx//x/gY9P7cnDkbzSdvwwDmylePtKreeG4+RnCh3EkLoKZim7+Qqz4sElHeSA2tsPTzfAnCy2/8MyUWDAsVkIcva9L9Q/lBPeD4TOoHEn+92T+5DzK6a6llWqx1OxxJxtpE/4V7DhMyId4nk1QU307fkK/qpOuMeWD2wsW8AirqGt0GQ3HzzL7JLW8VxhuaOH31MoV92G8vwqvfX3LoSeCIziZDu2q6tzt3VzCVC9EAWgg+4Z2XLjqfDyXUzluTyzrwNtZC7qI2soOFs+VGwnSjgU8BYandHoq9Btf5yeFFM7YQ+ATinM9FQJNYjt/bGFIVlDZ5zqGTRvfd1ul7UiijcugL9L9Zglgok5clokD0wzH9h/AYfrx1KBT1YofPKAww/DO5aFrl5EmOiP2EPfkjZOTsE4f/QM37QjgAA00A/NkktJlCDlSithdvEpk6Iktrt7IA/dJtMkCcfJ8XCHZ1WQ4stu2suhQvS+B7/b62Ph25P1HtlAxo/njSnRnTf1YvK9OQ5oBxEhmQSxXeOj+xEwSWQXRXsb+yr8WPFQsR77nbhwAzDmms5rdAbsyAfLaMxJPT666+b/C7qM9JdmzkkJFLVlGez8fPMdtKonFXIUA7NBzcdbkqi25EtpKPMATzPPyS6JCBKO2pLbD90MyHp65XLirwxIPuz+sP+GzYO4I2Byp8qVa0v5Ack3+cJ424+4U5y+tkZBOk+Nu3ZqLyvyielSS5X7yBIKeChnyyX3ViS7eCavij0+uSPeq1QrQerr4l8BCW+2ug/XvhxPO9SKAEwfm4jl6ThXLDyruW7fgJoKaoihrzUlW2ztD5jLG25XfE2TnKv9sbLe4kKUF/wI8yq1kJrLgCI9ObZsCK/CxlI+sWQxOC3oU/vsX91Tky3wWTKy9d1C3twlv832JZwLa/pvVKFCY8h2qV9VrW7hFmXmW9GMyev1ZqcN/aOM9/ODkjU+PYXM9CyF2D9D9O3GDb66ddCQjY9xTzGd0G2dEa8tDaYSRBcBePHrIFb5SM1YLXxlwS2QiBZMp6wvAhCAWA2G4nFwEH2SKE3qSbFDBondFw2L7NWGDf08j8528XzaUhB36+GSmX7l6xVzdnAPbfZZANrc8TONMlauXYWLBvKOFXE95w9LtCJw09tGflhn2EahO7A6/6hy1u17JpnZ8pG1N9LQ4zdxv2+ZY7lijVIpu41FVl2SL0/UL0SPCkG/QMFgBwQaY2G+MzXtMRZgI6VZIt1pPfmU2+hsWwhyCCx0wQlLHObbUCv+o2ohMMBid081txmVJCkk2dfrw4oCI3hauBVuDyiADF5G8Hd3dIo1pOXTGVewv/W7BAFV6hlZFLBe8zg72wly59vbsk8d3XAbCRi0v6GTizBxOEPfw6I54EQEWQZHe5ltgEzxFuOwZliV1ZIP4gaB+ZWQxGhBSq1nysDpL0rC8k3OsSdyN05iKnz47jhW75GICPLC/4w1PN2rVzDSgwLnkTPYTerqvZHd9Cm5aizlkJjfu7Os3/fHEp0k5Xm0ZbliXuLaxIprJkmNLeexUOPyqOWrw8eQrlocVPqEXOplj/S303sYbfFOYSOuGvln7QR0LaKJTPkfO8nC52JKJ8QgUSvU4tCO9kll34UV4RzcVw4/pShTnsGFj33WhW0e4OVbIf6Z3KvJA=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001033 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
