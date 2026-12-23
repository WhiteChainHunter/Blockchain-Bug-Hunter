# [BBH-2026-3-000574] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000574` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `76ddaaf23002875f75499a84f99bd15d2b32233a6d7029b6ca9a9495671be268` |
| **Plaintext Size** | `1268` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000574",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1268,
  "plaintext_sha256": "76ddaaf23002875f75499a84f99bd15d2b32233a6d7029b6ca9a9495671be268",
  "salt_hex": "adf8ba9e243bc07cf0b8470a95671e82f7454f585cf83b86d8407ce8074d0952",
  "nonce_hex": "907f4ecddc2940fc8bb00ac5",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000574|2027-06-23T00:00:00Z|76ddaaf23002875f75499a84f99bd15d2b32233a6d7029b6ca9a9495671be268",
  "ciphertext_b64": "e/d4Unf3JGUe90vIjVr3/zehMXO2cvzK7tvRXjDSPdzghCNar1yOinhRFlMyZHghlo4+j2mitu0cpSZm98Q70WJR5bFQGFGKGeP1BwOheD3MXTT8oPgJIV47TKmxV8+AhCeM5k49o90CpIroHT+XUX15+Dhf2Y5Vr9yLfa2EWNYZjLoZQDsYyCRxGjZmV0JfZrCsPhShm4Cvv7aj/UjKN5EUcvlUjQw6YIIBcSosIu3rl4u3JHAJeSfG4HEgqmnWnklMGtGCvKdYktSI8FDe2qsKml+gUXCf1bX0Ys8USIjftMQl2YMfz4s5acEV0g22czXPZg3hPPz3fMjT2lkDib4atvRx3xtiOoiknTRIKLtWCxhiSuvDoRmqWymyqAgzmdMTQWdeMr6JNOaTW9o7rXVG9Ltim2l9qzUtHPlJ74gsuSeGiKZ2sNdLXTYaJgrDdBaOjWvUEdfuj4VqNQzzJPWs2j8aGChHoh/Yc3/H5khC1DdEijKZCW4Fme144KhvBIfM1282zDTzqz5M2e3zu0bTOddYpu5JL9aBjfKO6ICIF1jnn/NRht4WN9w/0/l4XqthHNk87JRUm9SEh0jPiRCQtV2s/R225mHzemN2cdlipg7gRQOVKrJhAcGobTr2NLrGpk+BDzulHVQfe5kNFCWwwoC2OGn+9Ywoq+8rTtm3YsS8nZI669QRURAKgIjN5YTyZY5o83CJ858taD6ZaCcyzc2MZ4uIMmFAnIfVtjWOi+2KV4uRVtnPW3Dm5NrQKt6I6MoEiwmh3Grrw/jAkub8rS8SVkOePUvGNRxKNUKDLhhqpoFRmW8LHZew6t3j3+COJ7gqt0snUrtdx/uLkyapnH1Gned2Fukyw/8eXaTWqsJryQtIwYqk/902936+1NRS9YotO5dNqq2aPzSZWZeDHzkzefZUcajDPNXyxPoiAQQP3/aLB3kksrzSbbEKUX+iQkKCBvV2CEJ2eK6XgNSttCfo7/4pY9WD+fMbZKZnRLaK7WBBtZLZwnovYIxJUyOGArlJwgXVvhBdCYSgQbibscHt6w4E5VWd9uKAd1bzW/+oTDU3HUnBD7gJaY2pwZCOYIU6F2zVSOGSo7NXVI21x20TMXpC8qQtaWR5imbOALUXRQ6WjYciv+/dN9osxhUqcpY6Lz78wo6gOsCXssecuVq0Nv+THr7eIStbXvk73dMk9UUl/WmJI5GjdcPWUJ7K4X8I6CRoFFeKJ1seWfv5yqV4C82xPY98rjs8CdwPOU8wQ0o3tU7e4S78WZrdwdaMr06POAYRgVYJbFg5pXE6vPp07xnJfPpcf9OuHRrQEwheV+M8S9QTz3mtj9gmWYGME6FSHhMEHqhcMjDmIES72jykrUCrpiEcoiPJB+8+D2Sfddioc1WRzy6aa2SjolzJbvZmcdSNS70VwUKU2r0Y2Vzr4JvmcijscKr/wUMtvJqm/8uFl2yFI3B+/ku+avxIcIq7Ca+osJzlTrkKLXGwyEH83+6Hcj41xHLNMBd+SFATeC7m/n+nUW41LhcBEYRTHdwt9lTViJLKoywVeD+89+dulyvFiom4w+B0ZiMNK9WffRM5ZtYbfdPg9bn8FeyxbzWu1sMjXKRFyNF/CLxFpi4uI4UrURbCRdHE1qKa6cftr6McuAgHoTl8xT6iEh1cuIPUVttjCbiZeENzPhyr2BelMa99MRPa9pELXbcUK8Fu"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000574 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
