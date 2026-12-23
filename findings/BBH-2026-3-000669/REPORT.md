# [BBH-2026-3-000669] S3 Low — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000669` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2e396ccfc5fed9f9c9b4ac27eaa272e86f01ea7a93ccd2d78af4ee772b2a2b4c` |
| **Plaintext Size** | `1165` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000669",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1165,
  "plaintext_sha256": "2e396ccfc5fed9f9c9b4ac27eaa272e86f01ea7a93ccd2d78af4ee772b2a2b4c",
  "salt_hex": "5ae9cb58eb979c6a33d9a2d8e85697f25af07322f6a52b6ff0f14217e5f42667",
  "nonce_hex": "90bf2719d702adb8931b55e5",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000669|2027-06-23T00:00:00Z|2e396ccfc5fed9f9c9b4ac27eaa272e86f01ea7a93ccd2d78af4ee772b2a2b4c",
  "ciphertext_b64": "PFAkkDIBXr1CYnmCQGj5sGSiPwrSnDwxsSL2EQRwBcdLt78RmdnSD+ll4uN5d7uHqs7KOJgsNnmJ2sBLeg7l8sC0BsyIrs6EW6EVIt9gh1z04vlOvIkmAvxQkfAQ3kSUggLA6vLKX5JqZLJYEtSP+i3S1gvHai9OCl9lBnqhunHdsxnFK1HNTPOc9mmmloY/4GKZmFt93ijB7V5AiWFwbcdVeq207qSlbwa0/PaXfyg2C3159LdLRyRzDKCJ7qQqjxWm95N0L84KHW+I9vp5V/kgI4UiIrMbfOjCQAvdVhVORh8c35CuzJlCvrJ6YjIJjEd+o1e4VfDT5Ftij1OnRrky1PlihEf15GhfODpy0oCofMaJqhgEQd8bCRiUZgtFCpl6BW6J6dEXR0ZUheKjZvGrSteobAnoqfbno7OJzau4yyVQwTrINSyq/GATwMbISM4k29SmzVkJPhCLuVejtJS2P5GGoAbHUgiyrTbg5kvwwIRr8XrmU17u/8mVBu2BAR361eYzcdZRW6U2T27PlpsVRU9Xl8N+zuEY4DkHk7DY3eSVxQUCeIovx+xlj354ZlMd7Oji6dHu4/J7/4j4pPiW/xzOdgvFcomnO/smys6RWv4vWWMElkTBZXhsIeMuUKXGi+NzgjuTlzz18e94bwV/6kChOei/bBscQ5PucsTE7X6qyCebcmXdOyynbqOqscsqU5DZmmZIO8elZkeTDga/RHt9hm9zLi/X7vuFeblKLCmhWFcME+t2DqPjgBcMUDbYIOTY22Bu3+1bI2/Uz6ctyRFQW4mVYcT/kvMgByZp7rCrfZah7cqnF5fLNiRdMeXkDKsh1hbRNoADOsbVTE4ZWXWJAOUMxo9V7N2Ua/J81Oc3CMwG4+vfC/ifs2h1BfdzMGGiyEfBhAzsA45irHaBYHoF+RT4gjZGIgxO38vgxIfNfFa1lg7ZoZ0e1zmuq48+zlPelX7RRa2ITEvktAcEVh2iEtIhm4OpfYnb7n427IOJb0TN+c8kLITIeIqHXIshkvHHnt5rIKe9SM1Rw29jF0vNMYBjT7ix8vd1WGt3SFDnF70mjjJa1E8uHmLbxLffcjMX9sJMCKF/COyRQtga7DfkZZgWvJJm/0SydohiEK/SGTxEYbhq4jvvJDPvM0UiesKljCEz4lItHXp6JSgfmv/GBCa1Dmcp4y9//bnSm/zIQLX7To+iCkcpQB2uos2nrtywmS7Hha5R9JTvSMWEe2Mb8HWe4UrqUoYzMPIuduRTqbAgUN6K+YuAHRSD+6uAkY87e20EV1uZaa20rDLFl2qHYasjZOf0mzUreTZhhu1yMWSrSrpFQWDM4P+sLqCSDfHs6GYZu/tWiNjU77J9xNbz2u0IH8vDgdpZ2KKzfFjZkfKQU19Ccni75He+G1R7lAVBAVlUHm6C6EhHncACLveSeGRHFskZE3R6VGU1COqAAeEhJJw6k0S9V3VijQRD9rYNrazDPiXoKjvmLg5bkE8ZL+6baV+Fdh7OTv3CD/l4SHuiithRMbmJBZsZaB2tX31cK6GY7mqlEL2C2MgtJO+GJ3Kc2KymLfY="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000669 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
