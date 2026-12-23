# [BBH-2026-4-000385] S4 Info — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000385` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `b39a1f3ad06a1ad8591c496fe72148465dc98ec2c1e40fe01725584899efd973` |
| **Plaintext Size** | `1081` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000385",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1081,
  "plaintext_sha256": "b39a1f3ad06a1ad8591c496fe72148465dc98ec2c1e40fe01725584899efd973",
  "salt_hex": "223ba57910c85c07621e5df7c6605ed5e0c3728311500e216f7f58b963f07861",
  "nonce_hex": "2d5137cac1ed6b22858a63d1",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000385|2027-06-23T00:00:00Z|b39a1f3ad06a1ad8591c496fe72148465dc98ec2c1e40fe01725584899efd973",
  "ciphertext_b64": "yV/SaIjcafRXzPYctr5TlMynsnKLLoORyDVxi4b3/f7O9dAOgtzCkhV76Tyb+6fyO3w1Y7JGqYTqTBRCTQPYJMhdH61E1HXVoeaQpTAh8dhIfQ1q+EC37OH1Xwbx6sQ9Mp069O3xMJWRJnzQQby+4PemcdByMUj0cNpn5TQhwaV6IrfxqsnQcgMboI6CqZtXSNKAaVXBhnlpTznyzeA59VPQKMaiBtJf95uNv/WSyOSJd0lXzMn+oAx0otIuaH3ny49tGmYjaRQqZ87+7cRFlRQFJp2TbNDCOFlq546BqVQoSG3/OgXlXUAKMnq+YQoZXxxjfSpHDTRAYh4lFMYV5VXZbtaWoy9p8gkKW9a7WOGkMYka6cctfYNAd3mbFhSyntNhPstjLfDjiiO9lgI3nYx4HBH/x2wDHeXekU2WNkIyIo1GGSPA1y2Ob34uH5bbbsaogIMq+PzBcQv1ZtqnIoXQARE9Mj6w/6lSvqYChnT/OZczyWU0JzFpQNw7QAGds/nc4StxrUwoLHap0Ahd+mRX6cvBwT+uKmdmQ+v1F8CX6NBpbksqS35azCL2Omm9h8stjo1ZLdxzpf9hg0bJ3/ZMnz9g7OQZPVFFDdatORYy1M4JXBE9PlT6pL52qJIjEAukNxr1meZcYw4TeJfdXXWaqCEVlKiEqzcBVdMAWTz3/qadAWt1P/wkxlziSG3CDeLH/NXQ88jEdIarLDH9M3mhyLip1E8zTOZfjtGJduSaKRvCsdznuEnOQvWqlYVhVFTWonRSkuE1n6NW8s+A7i6hLvabudyBXa98VUh4grX4bdiVz+/11mon78ok/gXofNIJKTWzLNAPS2crt9CvECNIiNme1euEX7eJPUNv8YvN/cH72aAeaMPrQ4M5rfU0sJY9vhk56o5TUVJGwDxj9Ho9TeuIQvwpZwWNmoMJ6JiiUfFNe+12j0wm+VPlwO0+vLyvXRQ9oIuiSYJOVz2OEURGdD11m0lJQrbnR0BIhATRkQaNFZ5xfMnTG9gsacH8MwZVhFtXxEOJbFtXFMRBpx4kkJaGWOGLV3y8pF7dXUQRY2L2l6xbSxjhv6TGw5vaHfwnN6OWQGZ9GjSywQ3Y1Xj73wXtM/YmxifoJlUmkNCqWn7mKXLiVjj0eE0LmXkgeO5/AXIqylloALtbY++pyzL8pwoB11/DQubbYnSUyKIycManTwq4CHN6MoYYNGS+tOF7/+/koKwXpAEHXUnRLvGg9el1YOZ7zpG/VCHewuCR/okR2n5QsAmh+I0OFf9nGJS3crH8/MOdRjcnITC0fFrT1YUgsd7wkpz/8cjDbByQdzVBncfDFi2URiLjSUMxMU4f5CglNbOLYP7XtWCKe0ewqHQ4nOr7eONUiQYND297gTFHHDJawRL1Oeq86vTUuYyw7+mTraMeKiYr4r/gzf1hqDxc3ufgicEWyRZ/spcsGW+eOJNl6l4="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000385 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
