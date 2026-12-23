# [BBH-2026-1-000121] Encrypted Security Advisory (`XEL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `xelis-project/xelis-blockchain` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`XEL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000121` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T08:11:16Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-8j87-f6w2-jc3g`](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `XEL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d9d002647fb8135ab3cf73e5eea9f0517176fc282a49db9079e95ab679ce815e` |
| **Plaintext Size** | `2931` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000121",
  "key_id": "XEL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d663dee4fcb0c2acfb058eb099013ee6616fb899a6e14af3dfd10b538a6a2377",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2931,
  "plaintext_sha256": "d9d002647fb8135ab3cf73e5eea9f0517176fc282a49db9079e95ab679ce815e",
  "salt_hex": "f0bfd19ac780e4da5a15ace43e1bde0f7bdf168642930ce7b59eb61007b2bc19",
  "nonce_hex": "cbb1a2b9231210aa3a735303",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000121|2026-12-29T08:30:00Z|d9d002647fb8135ab3cf73e5eea9f0517176fc282a49db9079e95ab679ce815e",
  "ciphertext_b64": "8V/T4PezL1dTA2wF9JXcy2rO04HOnnqMIvxMb41+UCbeBrN3A/tG86WQs6hsFVySQVIcmH566oXbvq7ggsIHUIKUFER0kkSMQ3r4c4ziLRFoaFYcsC376gJnOwCCUias8VMDuywc2v+q2l29pX+p7eM/kK1uTKff/RHoJjicO30vJ1+bPPbvInIcegPJK9yMyA00wfKfO35nrsOdkmU7Juog1k1SpQmALQXCsCXpUHKn+ijZYK9IxkLloP/4bJFcqKZhy+HaNrszYrGUq5Ml3ILAXgEcGZU2lIQbM/etnmd++swK94mVDdHOJL0InqarKvTWZY+vR0uAXiwCGPEw4+Q+cBiK1TrE4J4LQMUQV96LjhnfjkvZpleOko7CexhEtIobuZu8rEJ8dwFAW5sYt72Lc9ozAAbFFe5DzopQHUMZNNwkVc+ij+56cMZR7vX66dvkqiDgMIDciG7UIFriPwFq49gaqdcAwIV51BR9/7wLCu4JIoS/zSnnldQaLSjZXkkIJLzGBlolKNiKDdBIdjYMJzHFtidryXE/L5EFiw1DJ6QBbyd8xIAsO56g8IcmMxgk01XrJ2ACCZVxFpO1Zgu///GwD7QYUqHaOkG2e0Ix5sOqDtj2LH2EZLXg9hB52ntwIDJSd353OXlGx/qbmGcZQ7L1ef+zd4mhOJff2gTGmL5ooY11erkJ45NWqkqK9ONdBme3W1MZiMGPqTG/vRnmFKvGTV3ovgHRmhblVuXHN1ccrdsUAbpW3GDf8u/cGNvlkIBDf5jE9YBFP7NuQSlKdKKJLTgeRsDzdd9LaYKBeI/R7m6B1l2nPrRdIB8892GOO8zIMjQBa3aW/MJyJkSiXXnqAIOG05M/IN3mFhcfVXDtEpiqGgmAGREaM7BD7S/9lPpL1SdvFrd1E4OWtWMY73wGWJZq/CdapTKgkyPOcjdzmbRi/MOCZduucD/q1glw18MQA6+hTPox2tIABIlu+vK+4zYrB7pBdgTbGz0tu7iNJY7EtfxFf8kUTqdEKX39xvn4NiAFGkFq7Et8lNotVno73TxzvR0jGwRgqnD+boB7yGfix/OJxm58IH/1YwblIZx9eyg+wuuSlE+2zN4KRDG0a5y3t8MYsMhZMSYwaBJ87cYA3G+oftFDUCia3rOhLgAqsVFVKE4ueq2mny1BSUlEoJrphKPee+tmRFyTzpunpCG+EHJoxGyj6sTDrppcepbsrHGe5d0ifQdGsO/x/YorgleW9cDWurl88y45/jgBY6uJCmCxOWe9qzLD/POOgQfCMyeTRgjpRbKgfoAvO+JLpm7DbW0hDw4qp8DzUq1/LVhZBppqDLHew0qEtXxs3SnjDC0nb8LoAIV5xoAKi8CKE15pGPt9TqdMdWzq62vQdinSvGYw8GQ3uaqseyZ+AP96hf0voiXCZvfrjlfJXapbi8Aw8PnY/fxnK48GM94ErhkDGAuyLQ2dZVX253SXWBbYeBLMDmkxvPYEPgQ3s1hOFp8pzY05+ipilZidZnje8eKPxZ9eNIZcXeoN5M7FJnnJxlxlXfK/Kg0WcEp02hfN1nJGB/VPnfcCN2CiOzrUBxnqU9JESl90aUJphGsQdcs/QTeqD1f5rdhwkIRyTSLNYJb7NGLm3490OFvIJcaC56s0aH6tOgk7BpWc1HV9+XSbG7qYOGkKIXlTBkj8pm5Vn6jQInkgGBys1NSiJHqjPjdVxz7Jlpo2jHJ4zaGDARHwRNmDj3Jk3n1odNN1yLgMGjte2JHGdsTgThJQL3lYxT5ri1DvfmcpYorQVm1ZRSa/jNV0y57StJ2d0wnVEfVaPHK47Mp3mF6PLYO6ptgt9z32CpGLrJH87jOMZsqzOEUSRsWEkUi/G7YGuMBJUQvxx6338aU4YNPfUjyTHiJEPor8hDr3Q9I97jRga5Ta/z+LaBiwn9WLOLVWC2CwXsgvarcsi0DkxOvRBK7lMGrHPxLYhvf1J1EsBBawCRwLqJP+NpUuCcberpk8tmCV41OxB5Q//zUKlAR592GYHgPIkzV9uG44+rsu7ERZVX3fus3ZJPTq2o9Zx2Tuj55fZ569nCHAVHI0E7TIADXg0mZvfLshOsluSQcbBJEd4fJ+hDVOoS99a/VWIJ6FXVxduhxhfbVzJQaIkgEbeZ8FmySjDqU2DJ4uQCLOoFm3tn1JoTdKWG+AoNJX576oypzTtFnpoPyWemQaivSoZsFusujO8KMOp9pkS4XGmIKcPsYYKSAitx/vHfwIz9N+JQN5Wzh8xc6P0sb6rtiWCtKtVKMb6GUMrmqhDOxahOSqmXj532+WwA7ZUf6yD83/YcNDD8XdLdqsfW4YBiWNDVJM1EpidbjAm5IeJhbqoLgno55qzdp8a9mP6xT7F1NNjxXyO1KSpI4sbErlIxy3MsDqviPceor+J2nw/FlC0yuF8YGMq8WSCFo0t8TzKmck5nrW+bz2njFtLdzzfXNVVVAWvItz7L5dwTUxSlTTIy7wJ2cHVfKz+ovVpUP5vsrIE2Bp7f9DJHztN7yFiawm1+ELpLyqvHB3gbBJj4Xp14kDGzgjo5NB7GcgbuBMFmJDUbQ8JfA+It7X0B5yORddkGMwbPDYmbb8lBE+Smu5ZffsaHrldzBY/pONrButbA64cPRJhGYtGWrGBoemGUNgJsktNo30MUFG0ns4pdgSiCSSskcEF3RaGFgJOjqXPEuTN3Fc3EVHTmgjCCPk77f2Yb7UEyK+edygfyk0ar8piOg7U2RIsUygg0uQN33NDVv0uqiAjr2Ra33dCuy2/vIfdiNUFmkvIAH/wPvV/fZbhGix+HHO/7IRwW7oGda7HVrT7ZauHnnPgG62OMt+YYiAMBcRwhJiHf/yVpvDhOwUYfMNZxYSDcQL6RTrrfLB91+0ruZmde6/SEnctbbmebxuEGBOpM1HNe3LezEESh1LGK/NfGDerXFhGmxd3sY0hgP5vjhxGhQyzXB7S8YNxPbMYmuWwZkEjSKJnf63CFChe2BV0OuQRki0fuGOT1A9I5QXme6shedlOwh+KBY2JpIhEEtYzMtf7AO5Jg+Cjk9a1F1vkBJbkVvKHplhfz4e9KpNPYy2s1yFbAugDQ+hlmUFCYG6CnNW+Wd5aO+iKVRYR55MzHtsVSw6kxkJm4JBPHYc2PhmuTJ0/q0pXBppJcsXktI4ayHJIH6/sZnE4ve/VnRFqzlrR8eHVVR5gWaG++e/zZvGK3FhHgfHvEyQ3+TF7QR+3UFOvYziQKt0PdTOIGDmBAJG6PITnVNOpkoYXbauFtT4feznBvBTRnzKYIaP7+qAoUb1+oDouunmEbv05aPGsC+mQL8QpuioQ/fSaaf9zGltQj5FwmVVsLAJlQTC2zDYQCPNWFnLiFvpidgJPBE+a3a9YiNfhEt3SU9TtHUPZiD9mY3h+isUzlat5sSB2idtAH3GO7lcY8xpeoXxHJcanRXmdSsuqpXynyLTidODPAAtJh5qG39k2A8C9Du8rxsfaFItD/CEmApRWm57I6MzNbWLMX2luQAg9LqvyemN0wNM87b0w0gzRsnpF2sOPvUCCSaUYb+6wyonHdcNqx9P/rRQTxYfxBBm4Cydaa3vVrJ5fv13/U8Bq10A3IHfn1GgvWgWs3is/HZ2pH7qxEN0OvzqPPRKgshWnpMxvzfMC+zFW4RrbI07LPf4dp7YpB0JziTjwDIFH/6CPad9wiuPBcLp/llrRFhOzJB/SU8QlR8iwv0yudgnIZuTVcpOLMzHuQbeljdzYU6pJM/5aM3/XQQVIjSwlJtP0nY8JXFMisosW3waZgcFitWKlaz3UOO9u5w+DYyQrEBoCDVwzpEm81zgH7WAAeETJleIyJ34TUnugOchq+UkQFTzihPs0t7QnnbpOr00LGFTHOAMg+kFMNSUP6yJygZf/FdCLJEareNmEA=="
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `XEL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000121 --key-hex <256-hex-char-XEL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XEL-2026 --key-hex <256-hex-char-XEL-2026-key> --write
```
