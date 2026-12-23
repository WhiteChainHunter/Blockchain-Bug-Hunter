# [BBH-2026-2-000399] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000399` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b59bc1cc256cc1196fdd8d81ffda9c3b962ce585c63041eff8e14879ea8d123f` |
| **Plaintext Size** | `1429` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000399",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1429,
  "plaintext_sha256": "b59bc1cc256cc1196fdd8d81ffda9c3b962ce585c63041eff8e14879ea8d123f",
  "salt_hex": "120a447af434eed560ad7deb5df4b1fd8a0c091ebf0017d9ac4dad5021ceb17f",
  "nonce_hex": "1af083907f89b3f12c9b4324",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000399|2027-01-07T00:00:00Z|b59bc1cc256cc1196fdd8d81ffda9c3b962ce585c63041eff8e14879ea8d123f",
  "ciphertext_b64": "uHOHvS082YHSo2PA3MwMjCC1OLMRoOzY+TAiPJ1UVt0NHl+gA7Bpv4hvRcSeiSixsID4NgeakjeMYlVY5eeQQm7zfn4qP5jk7SBOL3FV4XmTW36HM0jrKG/qPIar7Tk8YAzEq//ZyHQtpfNCzcqzOl2K9VDIKoX8uYfiCWGkhyG+EWwdE/VcbiZLYyEvj9xfHZpri+zdVvKLzlhr9kvk5yMJ+chQBtOhiN2ZKIiRRUE5YeijYoaIrJ5sa2nCevPLdg+bvUxem8LGfa1LLRwbdUne+bLBA54cRY3b3DHMRGAKY2q6Fe3fTXWOOZQjvs1K0VLcByeHopXPpfT5Vcny2ub8+crugMhjXsChYkJ6DPH6uyB4BUMofUDnm0HSvliIE6zQCFi6eSo2v1aOsESpLPiCIJc7OZvMf9stJ5h8LynGzhw5c1bR0Ltxnq4/uj2PKkk5nw0/Z7hKXmJP8mSWYv5kU/MVa4vFFt0tBjwq2wYRiDAbRZIJqQ+/64JrRxrfcXC7mIvtRwmrb6MhnMQKCIWIs8BCHDUV5ez52u7U5Gyp9NffOu3MSPeHXdC/Ilr0lTS63+zIBCoiGyV/Pn5btAIkEV2TlSSBeLzZcJn3MMm7wUMe1vzTwAEYBDrH8+frqVs5VdCoadruzsICZC/z6+cJziMMk5GXvpOiQBxa9LeSC59mGUzX4vaIje2Zzu7O4ME9pPEuI8hChdZzxKrPrEeyqkdJHQL93qWSYkzGLbObLRMaLLtsw+/YXVmappfq2kqm+Fniujgo2N70hWiOCE92d9y0bSklgZtObthadzCEt4ipLKKsb2a38nxfPbTKZjfp1CNw1Vdt74D7L8p0EJs0YEqRR5s5WZzbE8PKYtvJ5v1ll4Unsd2ak1SmWoofSWpa+VOI3WSwgUmERtdbzRLD+QmKvuKJlJue3vg1z/kMN36Y8hpaUdJ8+x1FL2G0IuGZFmb0BUq3K2nAfzQt2DuICoJrWlzjYeqKgOzzuID6RsVEiRlGHf8rR03IrnviYLLMgG4FIKm6yatKkZgiEolhi4lRfat6VvlBwCRL+n80nS76YfWjO/daD41NvJZA27/RqXseLC2jxuNhlNsF3gpRvkmdghyzOeLQkYjB14b0itHlJ6nrQ9AUY/2wkODcF82xVTJ+LraRjgOQca16RFg0BWqBSUhS7vCnA01HzIHIENAQoIvBViPf8oH3xGZuQuSFJD0aWFe7GOK6S2I7OlsDWt0y8xK0dUQOyoGjSm4S3zZts04VtfbMHQ+obK536bbJFF1tRAhJ1oCRELGVbAiRZtompMeKOpowRnOkjhZSfavrdmSsnmzbKXBGw1BKewJOQAg7J61ca2b150ww6Kc6Egd3uMRnB4UVyPZzLoMJVJK285oSDWLXHlndP5kTLCaFd+MqaWJkkcQfn9FMvvyJVbaMqDSzKNX+a7q5UGqhw3l/qSiBtewTF4QOStFQF1MPwBNO3B5PsZ3nJZb61pDrz9kXYh9XUjgCsXedR5zdERoVzsWEYV88tZ/Z+RqL57EAJOd82h1zEwI59CtqRa2Z7HO/ChIWLgzIt/5BvT+8XBOREU8cBcd2U8mmB538/AIw6skR638OD9RVGGvdiqjoG9oJYKFzKlztQWtKQenoOut3EJlp8fnddbkw9mr0IFJP/hO2/lMY9jW1IO6luAJmqMPfO0bDTyRa5YiqE32D50WNG5tGSB3I/MwYk74gE19P3VFnWmE63SVZjmj6zIveJnb6sc//lWBLo6ruhWIPk6WX0ucrOv6V3wGcTFL7XjiP4RY5W1aHyRNjHzwLl5t90lA1Yn9d1tzGALtHHdQF5Y3Bav/VaGYTr3XDuizgcamHwy5Ob55Br8RqErfFtOkkQ5KD3+nxRkz95n9TKFLwh6WPvhH+3zRsUP7NuG23eUiydCY="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000399 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
