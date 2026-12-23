# [BBH-2026-4-000650] S4 Info — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000650` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [piplabs/story](https://github.com/piplabs/story) |
| **Pinned Commit** | `6629ed11b5176592a0d4df825c490ac082c3bdd6` (`v1.8.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fde254ea12b1f72bfe78f522e387b2106fb77f283d1952e247a1f8b3bd67651b` |
| **Plaintext Size** | `1341` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000650",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1341,
  "plaintext_sha256": "fde254ea12b1f72bfe78f522e387b2106fb77f283d1952e247a1f8b3bd67651b",
  "salt_hex": "8acb8809b55a4ed7a3fbce835df55e1770d6567969abe345ef9e3a68982d8a0b",
  "nonce_hex": "7f75d1e292edadd095e512e9",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000650|2027-06-23T00:00:00Z|fde254ea12b1f72bfe78f522e387b2106fb77f283d1952e247a1f8b3bd67651b",
  "ciphertext_b64": "iZsC9LNT06pzXH0t2j9QstGXYWqc5QsX3dxIU/DZPeXBR0ru0oIdCa20tO7DF5W3rZ++IQvJNndJEPmnVSJHnjePb7Hj0EHHf1u02q2Lyjaz3N2TJeMJZ2Oh8y6e7IMcFYWkjftk2rn7aLpnk52OFHhXQJMvAkrnsnYO+MSmg2GsWI0WZXjWYID0FlWUIW+p9bTyPO80q26jA8c6O1ThArSE7Xq/QMLEMtQgMpkQmsqPHbECfXCayRqTwGPw8wHDZuca6zCSNByWb6Y5cOtBzP6IsE9vKvm7uOCLpKP8Mp8dJLjiXB0x8+/YAq4Xbe++Q6kFuPdBwCbOnVrkcc4S0Mid+qk0A8fcI0I4tjRUDVlXU8VYYBELsVLCOTy4cLW3WSH5vNDeiM9UXKLLIX2ExkwoeFszZR1AGk0SPjFRen4k4w73stCfj1/DGbWUL9VEkylWpvXb0r22EyoXAQMqmV8MOM0s0kTtrcFO90yGJ5XLGIjpLigaGk7x7Ix91raeilMF5k/nbzOAsng70cfOTBf6m7CGgzIFrZ+VUAjDtwIteTymlWHODEtCJXninYUhZwJ5E8Yz9UCdf05833LkePJD+UdseKouFhNfXsPvsMwNhW6UjKfTzwP+8nezS5M3yT3DDT9hY6geLtkcUHFpgl8f1kw3PNqioFT4Bv5tmnAp2aXBmoKaCh45S5ClrkQkcUP/BpJ/Okw9OCDNRQrePrGRND5w+3FCgtnLVJlcj3YPdT0+oniSBGVSPmujkoBc+dMy8F6wyEirR04DZpInaJw+x9bOUP32z47sfMYoxeDlwLwvLhuS1oFpCUCG846l2tQjA7WP/XqOuQXMS0fITqr0MJ9K3iQehL8UBbuIq2cAMvBa/9t7+nIwsxuxymgbDwOMreKLIiBNYKPjU8G0D9ZJvHQV/iXj0oECg3Wr61lP1GHMV8pz8+6M9GBxI0fvq6YZaeXaL7sagpsBw7wpPUIg960COEhAzo9vF4aoS8OhZg57UrlnLx5ES7laoDa0nbq9A27JXL8lkkAfuOQDTmZK7f7yvek3hs7/oTDvWALd2pLiwNQETCEsDw2JvU+k6Mh72qBQYKlI2if+2xEwwxupW5a5epJo+hW+gfQQ4JLSgmntA5eMxC+VFvqmHoLtjHH9t9YpJ5X3Dzc8Ibq+C2SzU8/TpHERemqa12LQNppMXmRYZJ5CPmz+sYHh3mD/H+ziFAwjuLwhu2XB2oQVqlHzzbFJ6HpiVa6/xfqRJZWv3ElAWJumMArZd+1teUtAq7VwWEpM1GY+NKDpplq+Eddn13a/2pO1cBZVB1wqG2pf+oWlrooP2k03Bx6EtksVLcudlv2dVcO0Z6kwzol/+epRfSUyRQaTZKVsa/5kc0UFPm+fSa8kZ1n1XCWW756ksXwGNGqgXxmVvpqlwndTxABwTgTxcFDB122hheGh2GClglPK69WAHaI93bhOaqTUHNzBwoGj03H0X4IftYSTKjpcbLQWL775cHwrP+os33lgiT3hUZBiRcL55Nrv7ptrmUDv3UNO2GlkCdoWWoJ3gLKmvbAA82DYkvGV58XEEE13NubONMvS1s23d2ZG1njd5biljOyWLmohHHVd66iDHq8yosH+HFToUPOyz3xq4MmvLoKiEojdYtHyW6EGoMsgz93MtWapgAgrWRMVfCWA964rrCb/GB/ypum1Ku3A8A5430CcktBJ9hiYxLCYTf9Oi06qlwO/W2KhmFaSmsihGqI/NSlGbUmHPWEqktFRZj9enfYgrIGp9VCJ+IRuWcIqYJEV4DclsrrOK3vuFA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000650 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
