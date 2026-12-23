# [BBH-2026-1-000361] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000361` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `df956e7ddbc544695ffe5e62148360eb41706ecc45818bca61c2b17dd1b0ab02` |
| **Plaintext Size** | `1470` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000361",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1470,
  "plaintext_sha256": "df956e7ddbc544695ffe5e62148360eb41706ecc45818bca61c2b17dd1b0ab02",
  "salt_hex": "2197f15ac257d8a030446228deac3d69e1734bf67e0e12dfb2bfbff5a51d2ada",
  "nonce_hex": "89429f75a52b051f5c00dff3",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000361|2027-06-23T00:00:00Z|df956e7ddbc544695ffe5e62148360eb41706ecc45818bca61c2b17dd1b0ab02",
  "ciphertext_b64": "hf4PiM5Rzd0OLAzaTmTHrFaUpCNYHEFLjNs2LH3w9RVMvf5NyXOPydofwk3JbTwFZz58dYsQBtjSYqLvt1cOGH2pLnBU/4KzsMg134+6XtA59UaxUbriwjbeSwRuv8/eNTec/dp4Tx0z78uhdnuiVQsvQES3QZWwIT6p+zn5tALd/tSMJ5AKsp/+DMoSRNUxV7zJo9Sr5DDD4VzzYx/0oJDT+cgcjVj7SEdUgjFIdcxOU8lLXs61etPBxsS3Mb0DP94HplgALeKKh4J/l/94/E+2eOYZt6CLcIpAEvNP1smxBvq3Re8awFb/3NgGuMdDRI3rwNqFxMS92ADEWwNueRY3JW1srZgbDIqYBHMIy/VJnMOSsArY4eOun+OwWc0fdy2bQYJDiDzA7sE/bod2cE1fz5+MgXwkCuAVEcQTu2JHQtz7XjfChj93druWfcel3O5GPGTI9ZBF0fUPYVICiWyszGSGt/pbeZlq62zIzLfCDt+ibQQuDgZtl9VOUY9vCJdyx+GiQV3degmWwPkV+TW/jWk2/b4ItWlzgWfmvcCC6JRJcplXQSrcdkEne0soLGQ3XQH0GChm1kRM1iZh0NnksjhtR7X/H+aKbctMDeoGLJWoNfvjLJclktQqk4UrRwridVDemPRs/XBS3ao8fIJd1IBxaY+TArOXR0/NmYFgwAz+9ZMvUQhK36Uk1byWLeR/axS1u1U6r+qlJzjFuGRSsLnf9Hb9qm82sY+oeWfYbfFlthX3YPLJsXGiw1nzZ38eR73e7eagX+COLxUT5rcnMXoxnTgZj/XU5i7+RPZrBQ5ki1Gfwl0Pp6moR4UdveC8SVUmpKT85AZTTVIVRb073MSvV6vjDpcJlkXY9/04+KKj9Mi9hcs3CUvM+zoKzWtPKAZpJkzOuCozROIEXeVvoKovBPAOGaxRJGdeaLm9XgcK4wbwixqOAmiWAFxvu+M3FAvfS24pSVj5Z7Cc/Cp3GbP+WObcDISdWqfei27+NV51Wi60jo4oSKVRxfXCkBzUdaK9Yx6R5V7Iu2a3+/CsgwM1Y+6q79XIwL6Yu85mopUYumqs4u7WYfiHhDIKDQb6sansZExn6qyvXwu23P7o1f7EHTx57/rpI+snI11UCGHzvVlG/AHFLeOSuH+DOM38VhlaL50rzTQaqFd13cFanQQSmbbJwfuhQyT/jeS3v18Z277xqR2VN79QDlNZklcXPwtIHhi1X87stF6HIgEFsYW+fCmj15C19mwBJ3ncnGw+dpVVgSJn2+xjHMjNbZ/DqpMpjO7xDw3UOGItTfNFUwPwEfPzsBWEMIEUl9URpxeUk44iIzSzIuU6Km8bYlcBsjHxlCK+O5g400HqNma1iQSpYwKsw7+1RrCq3aQtHU0jshggWZsMHu5HD46nbFa7ZmRmd3QYQcgRxLJl50NXXTH2rIM3woN38sndCVBpTNhVRyTSuSHt2RZKaVHGMPv+0YVPtf/Qh17+K8MI2d8Oy84npOUpK/eLUWb2MdzVi3S4uwIOtRqjL5kzlgM6aBX36vuipZ7H2Yq7hpLADPaComzvWPzXzqVHm+AwNGbE8IqI/CQ5aJ2CBlUVQwQqZw4vFGu71x4tmJbbHqaONmvMhf/ZL1hvtr2abmd4OvGJJgF6QnEzuu+v5fJeAmVcJgPTQJZPsU4xEeedspI2Nl2xeF95khKf8vYtoyE4C/fIvhSIvuZCAR8mJBJfjsGkkp4Vf8EoEwDY1Sfw6UkxPUv2mFNJobgNyzBFwQ3nNzRGa+dFrWuNYxRYYz4dMAmGEC2b1t9xCNHLfX2z8I/8xeqHXc1EwI2Zg5UBzedq/GKCX2ehi3X+Gb510N4pOE6nCevV0Rxy9BrgoG1aBBHgX59R5QSmouIPvt/yEzIcKGrXitAmFPlK5XaE5GfrXSZwtM5QBrpYTU6e3H+31343t+n/zsRt3wECkd3OrmOblF/qDIYmtTlGSBXtk8E0LA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000361 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
