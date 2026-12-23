# [BBH-2026-2-000377] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000377` |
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
| **Plaintext Commitment (`SHA-256`)** | `78f380c080c4e7c105f2b800c8725bf7e1b38d3bca0b3b19ff1c22d61cd442ab` |
| **Plaintext Size** | `1318` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000377",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1318,
  "plaintext_sha256": "78f380c080c4e7c105f2b800c8725bf7e1b38d3bca0b3b19ff1c22d61cd442ab",
  "salt_hex": "f8b094f530379e362a7e3c6061bae7aaf1f067ab29918c5188624e2a5f9999af",
  "nonce_hex": "c16eddbeb1a58cb89eaee72a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000377|2027-06-23T00:00:00Z|78f380c080c4e7c105f2b800c8725bf7e1b38d3bca0b3b19ff1c22d61cd442ab",
  "ciphertext_b64": "Nx9iwUrxGMwQcgOmpgl1VaUjw31gj13UgIba/1YzAdnV9NEMuRGUiFdDnzgDy3r8RGeuIGFR7FTxx3H+6h8bdvvpfPF4gHTgEBHIBbsTdjByWm4yTLkfYb/HRow/iPNxctq5HiEavCRKbUA3HFkP8TmPyIisaAaaQbJP+2nbzXRgVPO+vTsl42LWaj8WRw8bcFOg6npyicQ/C52pIujKAZGTegsT2S1LL8sFjAEoBsjdWqyBip54oVth61wjSxaZokkeebEJrWR0nlZOAi97E5gPp6M6ee/1xzmgGAw+gygRyGSifnYmFQGr5ly2YGFTvq7RKV93iAuejTB0PFdvuflsRAUF9y2AA/r4lGKBwythM90T9aSuANRjbVjbiCAxg6TiGUqGH6CJMExlBorMPqlnMiZZq9xExBwY/aP5fXZLTncui3kO1E4VaIdPo8+drpP8YjdGF/62iw75+yf/Vx0ayvZQ4GdqzZ8WlZOEq+0nJgMRLqYJojdo2egf/cN8QMGYrQGhLoYVSOfuxh75VVj3r7diGT1RnQcZkKk2/pT6y406qb5iN1k1JGtgYYkudPV59w56xkYjYQqb3dyO8FhfkwueytXGY9DvKTQcvYCSmrVcttZ92XwD9odNPkD+wPFwQlzWXSGz0h1LoHXQZXPGkEriRHabGjg99JmaomMKE2y2wScUel/qwg3the3LklvR9EK5Ylep2Jw+OaoIhAMMhYQyPpUTueq56tjMIitPgFtaekvId+pQwKt8IszBkS40SF2yaulvg+umzO/NQxFXABHYxEpN+M92zImj6jbmq/AoiB9iVtiIltqueRPqdFE4T32pE+RVDaScIEsGtbdAVUrtIMoXz7lwhT6fBLCkUaadnKx3ukebfVhvgOml3gswaisPyUhjoD0HPdnaNX+pk2LMXE0EvHbXE3Xxq7FlseNIyLO+tNalMDoFigc1v9WWKmqaJ+TbPRM8x7ya0wNpnRcrdWaYOk7f8UlSRpxgfgjylhPb0srIGTFdpWMCENp/BgawNPAwB8E9jxteN6azdb0/t/RvvsnLL9DXl0BV24i43qMNq27dTx47Lr193/TYHJ3Y6fPuF0qbT/ZFAltEH5Mu7mGHG1+LtyXqbVWCBEbBaZvFXI9Is4Rcb/bsLWDyYRLpGgtHrsMoMy7CTjaiB0PIBGdOYQ8rM7q+P/WZLqc/tGN2DGxhzA2iY67PkCMOgtKXUAgNJDYkPrxpTe1QbFK1+ulACE3XXGU6nfPv1AXxeIJawMbtehdZOSpcCkBTaxpE9VS7YS/GiwhdBaMl06kherksPx8R3LscYi3945SoEcxY5ChqfpCucamb1htqDGHVOJoRiooGTwapL/rlkHB2G4dru6eU+1mvSbjIq9UuAbQwmts6LxBc4g1VW4vfxrKw7DBV4CroxtlaZo/YmoyTp3M7x1cPh6QPN1BxbZRSZe0XCRx6ugvkfiKhYqZ9XdzA++SlNxkFcaTHS6e8thp/tlfQ+sQU8GZ8XM831eouFbYxgHC0zPI4r2ygMsa9Cc3FCfAlsZ4PJ39I4jVRnuNu9olJiy1B8I4gn+aYju62OfFG3hm3Z196IUHY1g8xh2rvS8pqPTWVB8mqqLbQXiSeo8mcKD0PoaU8sMCXvlZBOJpwgPdY9+R6mhjE3GpNbWfhLg4ZwB+oRLuLa6w+nT3wZ3EJ9ONHivnVWP67S2dysbVqMYYZGBTyJWIISqD9N4EPqX3UdMgXvDRIwVfT4CE3T7nIjJv25GsaVHNziZlPUyU="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000377 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
