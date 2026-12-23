# [BBH-2026-2-000402] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000402` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `11ae957dcfbb0e708612a96464d5f23c68d9f1e10e6180a2d5680a98b3fac891` |
| **Plaintext Size** | `1751` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000402",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1751,
  "plaintext_sha256": "11ae957dcfbb0e708612a96464d5f23c68d9f1e10e6180a2d5680a98b3fac891",
  "salt_hex": "64daae60e5a06b4762cd29e7cdfb2b7904a7ca7201bdb13b47773fd63f49f5e1",
  "nonce_hex": "8a4da552a0a024f5efc60294",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000402|2027-06-23T00:00:00Z|11ae957dcfbb0e708612a96464d5f23c68d9f1e10e6180a2d5680a98b3fac891",
  "ciphertext_b64": "wwhsT/CfkBt5ZW6+JBsm1Xqw99nxRd4WUhZ5Z5Ug+Tt6dchkw/Qf9WCKsrYeRnbBI7Xqc9a0K6tcA4fB8RzPhJv4yUZ+sMyIUZ+CQcjURJkBrH3qZWKLDTdgKkhzoIyUxultXnZShYiKEujizQ+8wHxvZt8513YxYC1tkWMS4+aa52jPXBtQmkqXesihVK2oOCdosPaSHdXxDwzZ23d0Lz/Hz9hWrox8xTC/2bT4cThDnP+eYJ9htrWZqFBaI/p4TQ/WwirhOPrGoL46xqwRa/7JvOCzQQjihnOXp7yUeKOxABvMV3PMgZPqHUQENuVq5vLEsly0g98wBEqg6AzJqY5+FP3eMxJ53s7WaiGoWpdQR8Eq6kODpdy5J6GOxbrGvtplWwxLG8gtyCd2/zHHeIwD1ntcJS0Wm05IgNNgxyGMawyYx+OesbYAdHoagyX4oEf8mXro1WJfAeLgIudeBpwWVBHEGPowFkd3Y8IGJfWmZR5ylkiAsDdJyhGDW/kmDB6FlTf6VHPPJwv7PR95PQWbd2WC9ZRCMKdr6h/KK9Wd+xOIjlycM1+pWUfy+tgEkwtK/ZmI4XOcX5sqNLXWDd0Cr7phckAYaFGWcl3/kmOa8F4ldJfWvWR5FPDZfKHSnRSEINNIRNmhYPHFwHLXmSAbAL1RLSiBeUzMdiQG1S+2O/SjuPW/a5heLRAEVkjch1ygTPf9DeM47L2q8epgQK1K/jT96Yo3lVbt6Mr0YhsT63dbrXI9ZAvEku4QqNIZOJIuf8nplH0fokPWl007cHwoiEW1u+Lnb5/+yA97jrQZ87HFEpn/nZLA0E7TRZgcErOCrs2mK0KO/vj+F6/TBZHKtwVs0HFS87hgon4AyNIzGj845CkISNeGrqZ49TZh00U7Fd4ZayYdoFVeGrBdR3VcS2AreElpV9HCsMdPnw4abZnq7DMkB2HDYTHZ1B5oNLAgB40pNFY3ZKPExdA2qmahydeL6eQo6S7mjHqriuXRPfW5f3iGLJc/4YMcMZFVRrTO6idYcMLaauK0O3opJr78+H5e5aX25wNHY3BGXEJwvPilk/p/U/Hk08B1vU0ZHDfBhs0JIm7A8oBDnUH1uXLnrvQ3uNomVYf0U+SzBj2rJ9mPNV7z3LDYEZmGGvfcI9osw/6dsERiGjxhI+hi/wpj8HSrc46vK0CHcqJOWlyYx/JQ9J6TR11KhYnO6hzn7Xpuwf+LVlUsDQsDnf94+6ldDSKfKj5YExfys+qc0EVrG3jRQAzpAeCR7sWD7vimmlhiMSJL7RiJxlr/kJjqrfezS/G2sZDGcKTiZdOQI69QQflJ8vhT5ihvMpdCDtv3vqfrxgmv72QGxfD91oqGwb25jjxlvQZYFJyQfzltYOFXPT5i4Bq2Idq14f3x76dU8sz+6hEam05x5a7iLV7u0XO67KM1I7X6edsGCXv2hLRRC3vtzxw+YXgv3qJiQ3L0rNsT5YGezqbtpH1AZNYHxyS0T/vd6/2lPs34Dr3S6SAarnHqlX76RJYzX94ICKHB3PGvfRahroydEBir/61FDmt/x52NHKyBl23+r0P9H9mnXT4JMNePcKQonCGwHrlhR7PpmyRWdNTaLBOZ71wHHuUuQamoDY+im9h+gO374hjsAQ26waE7/rFtzWr+qXMDpPXmGB+reFOuGL8HA3pe4rieLXvF8IBBuiD1c69x2JIQyIQsA3f3lOz/+DnQrYPuMgd2M4Sp/53AEflLioZX0Mf47O+ZoWeUta8DLqXpIqK8VGmBQWNVxk/3Mt01jRDjqaoiNGapgiBrwkXRVOuvVyypxU+AUO7xGyiIWHE9xbBXkdcXXOW629+OVwZld0Upm1x6rJb/TkA++Fx7qblXEAe5OlSgbedt2C79YyKeNP30nQslE56zk6d5k03I2e6YWcxoKFwz+xMToI9M/PPLsKck+PUNKLNqI9oWGvJbT1+dE4Be/vSc2zuJ4evX/SokV+xFDue24JsGqWstkKhHGfv8/JXAmR8nkwcfuVxmVUoUNCA0tqryB65JGEtUpnvd56p/a4fJGwSPNdFAKSinpp0/N71ZfJGz1kS4URDEfIidKPdE27el+gJDuTrQ1sDRKEMbWbyWvaW5EvWCT7eERiIQkKqS6dlK090/9lzu5JW8RlxCkLLMLj5oQPnD6YyHipt4dX6tJuJvyeyvUVGBXAMAVP8fdGYcWEh/5WyE/e1yJ8w6YvO8wpQhyJFE5EFAN5xEmqxJZioDFzgEns5TlrX1VdX/TzmKiZW4AWuAJ6CZESYmF55v4SaM3dnYj9JOAPasjFTK4aTDsbKwr9dPnYIL5iQi5qokWwRO4wSUVM2vj1yUW0ER"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000402 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
