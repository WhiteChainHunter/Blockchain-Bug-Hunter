# [BBH-2026-2-000596] S2 Medium — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000596` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [sei-protocol/sei-chain](https://github.com/sei-protocol/sei-chain) |
| **Pinned Commit** | `ffdd5766e480d13aaf436ea5353cd756c8dec49a` (`v6.8.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SEI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `615945bacfb60e552620447a83bd226d5a5afecc0ea3eaf2a626fc09a5f69cc3` |
| **Plaintext Size** | `2875` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000596",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2875,
  "plaintext_sha256": "615945bacfb60e552620447a83bd226d5a5afecc0ea3eaf2a626fc09a5f69cc3",
  "salt_hex": "63fefd6d228929e88252072876c7d8ccf0ee1d181ea1d9d3aae7373a46d90798",
  "nonce_hex": "172edc280bf3f34ed609c86d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000596|2027-06-23T00:00:00Z|615945bacfb60e552620447a83bd226d5a5afecc0ea3eaf2a626fc09a5f69cc3",
  "ciphertext_b64": "jB9af0LbTpKgdd8S5sqImWBNDhDiZNb40++uKUH3tFiTWpMV7NoIg4idUMx8gnBiic/LulXdAOYIjYEspQd8x0fNfpedymTL3bshW+1Cjnp4FhRNvw/qXhjv5CHqLrKhpdqExAdRLHAdri3jvGqYPBO2SEWYkWUy88p4conkNdDikqrPiO7AD2zTAjSLosPsU6FWMJpnkCBzH1VTgSdD29H9UP0iy0VWS6SnZZhva4TIdF65RtJFDXV+cpEGkcYq7bcA9UybWcxdU8C9MMtOFY86H4NS7cgdR40EgaWC/PLMnVpbC5sYWOSw/f3A02FGTD5Jcyhu30k630tQOeOZxMkHi3GC65emMgQwOsXtvnZihGRhGoTK/YV8f0eBWgcWYIVzUCsL2S4wivJDHsUjHFLGwa555jaeX4JtG8Ore2mVJ4Qfble/oFseUrYaDdGUsHMGKIjI3DjBhFwkTZ6BRJyq8pQOADEouBY0NslGa13pZPFQh3JWLOEoYm+7RzmPxW3JTLn+lrLKMVXekREc5FsQd+0/zkzA4Jcew6gYzWUH4Dis6qElN/DvHlV3K0p8DpPSPfEK9KHmmr+8OvIEZ1hTSYGS3fP/Yjn1RIny79SdmyCFM0BKbgyFDOJI01V3TEEPN8WBvwmFMKkuOR/pLR3ZTSvQKjgGC9Ft8oaaN8tsfBJNW7FDPZVqVaNDon2QgJS/X5PzmD4ZcytfZam2Qx2mugFXLCfGaLi0JevDGjhvH3evpamwfJat/Y/LPPcN2kFB1tmnWUeUkBfIlwK/EhNV0I4INAezKHzRI191pIv+2iVsUda42LbAGLCcrnDSKN61o5xBsSd4ZFrcMaSAKSYgStfU+dkVbvhpAk2OQrvTozF4OVGdjroQey3oTOtfcqV1c8NBFzptby7wDOQbd4nYuSskM1/c1oU2UWYt6JiXkVoqippY3GpkozE4lb5mmhUnTxU6wyRBrlRLeRs3qcYw8kcfK2+Rt0bnjy+6TGFzLnTT1ljRogRROevBuk2VJWbe+HD6BmdddGpwgKu6CAbRsD9bNM9/7+M+84+7+iljqqn190SWfs7TCjBpEwbXV3jc9spXjcEbe/+kxVSlvSMAmfXtQu7BDMmkIJZ+c+JfQ580XSmnVTu/VbEQcIFr7kM/QKLB+zxuMEa/5lOFgr4YFGUFHq3wrvEDFkTSMTJdPJzR4GqrHuth1csVKx28+JtvnUnBuVwfIgcoF5NFJf18PDlu0CFUqepb6UiZUsLvmInHcYBbtsRi++gxsFqffK/K7O9BAip6B/JdIQGkSuIyuR3mMC7Bt3UpI/ASq05jpQpWRb69MK9GxP4Zlc1GWrdcLwrx3pJGZ7fXImizxkvXiiL4bnY24Jbi4fj4YxYUBEDEAa20+f3PPZWDkaHNqy2heVDxSixPzXpO/dPTa8OOOSl8/DtSn0CJTkgoecGDqUdz8y2QAFuaUVEdozZ0WqoLB6OyoK2pxTgXUKTYzN7S/rTl+ccEGr8ulocSmHJHIoauCmK4hyZ/pCOLGvPkdaQckCCJqGWY8mQl8grXJlwFJQGULSNywl1ONjC45GWMyfh12KbdnKrRGjFfseyi0qKZWzm7A+ekP9auCWqc2b/0FyjQoS08pSr7UeKU2U921bzIQFk85v0erJWadcTHp1iRXUr06nyc2OfBwHDCB6tiu2ffNVOfjHd2AXY/1T7LwDozrDsgEmVks3LJU3NrVbB9PK9XOgXA/GWFh3ZwvucmOdymOjPGdhlfml+y/sQGkXC7fEiw1aXQR5tHmL2ev7bPS0+njv5XG2zoTWLgW+TV3u5zSRFi4XAH5w1r68P5Y62AWc4Du/AkBaZ3ja/uUt+Mdw9g86zgNiW6Z38Da4Q3n4CeXP4pesx2q8h0Mw29zUVjk6hd2osu/ScZFKn5lMObSvEihYbuUWy1TYuaD2tSu/T0Jy0IX3loRlb2MRsFh3qmzj3rMyRjf3maQEh0umOw7b5X4rFWvYx3JSq/0e6G5J5pD0xfkMAL0F0xGNFWiaEQ1PFTORHv6wRpCl0LrSUaMkIxuwAdhy1q7ZQx2C/fFpE4nzN34aCVHj4shS4/VtYDuaj87g6ftxPX4+sloxsYNdGRc7a8Cr5ijysN08Y4BePOa2+pGEzpK/X8O14/HJCQKHiRWBZej2V/T5pxsFezj/0LWHC//2V24/E1RsHC3OozB51VPh70FfjfpWyKlK7L4HFOR/WZa3czvmHgZZ3irSfhNN73W8i/BVuEnexuamWWCkz4ZzuQ21z6ot4T3L+VEhcDeFrQNJowd2/MXi+TaGuECug8XYsndIVfbeptCdj5z6IrkfoQA4j3S6j9/TlgPmjB4vyPfqI28Glxpq6Jy1tAK2i7X1bXogxKWIPA2H5CTXuBgNTwn82gi1YlJIdun7p7+9iySErIGWiuec7jYEU0hk6g9MJkGZ6KateHIzAYkbYX4a59VybvSfkWIlRV0BcvGM24GIhaffPlKthjn2DpXSgq59ObW5VyIYcdd5yKiOtUF7+eWNby2OCgLi2fJqHwXlGG9PdgBlmSzj00kSMIYjFIRl6jHJ05h4JtW/CB9pSLd3HC5YaCsdIpyuZmrcIDApLosCYhZTJx4BeH/xX9bxE5dhJ0yHERuDlQufir/NRxomXRCngcoGdcRkSqVXPcieuMVexlQYuvzWFGBtZ5xrJVvoErS5xncu6LqNKeVOAOacIvhZCKIf+XdJrtsaXNpiVQq5B3Tp5dxsem7GFJx0MsBO99gVF5HyrjLK54/oskzMT+VfgFQtazpUpBIT3dChab6gdSpeiAQiHI6eAPSZC3UqFuZlqYmEfN6t9pkc5t/eeKeb4Uj3D8K/XUcBBujBhTbmohdL2FvRUZgYnQBmCVAVXFqcrPvWjeuI98VCKRL/XgLo7BO0VXVw/U7OY1vH7mLkop/x+6O/kOoy/I6UokHSM/AO3a8Kr7G8+1xIOFe6DxRfYtoOLfo0bsEIIP6Xil2CLBcGCKfEzkr8CdVGF7SRVlNS/CDJWfUxz/uKUrfY98AEwVLqiDzmdePU5udOZsT6a+/3cDMXZzguYUFPy3Pe7ahC/yoTtcWeqAHq3dPJMH/yk8qmOgYLCz2kmD1sj43HXl6eDikTXTjye+gmS7ef+9gwoCMWGJ2qW0lHntwVoGN5+7VbvP6HGbuMihpzGUwZg+JabOyXg2Cqq56dfxFyMVvefWxmt8LqD2rvwXms3AXWLioUKlnNSj47z8uqYtSA+DWKQmadcDuwkjVgZNgjq5zPiwPFgS5DtUEg10vuF0+b6MVP75qc8kaXxbH3ylsfyyvSkBKUSmQoqDqCZXRwShXmYs13Xrn44U/uSKCFa359gWu0rTak2Ccw5r+bBIAtfdjeqlXhWPONNCTZ8+9SgXlkBtiVYgTlK64ozHZtcWkGGXPBJtxoIoQV2jOb822R3adEekT/9D+ZclzZcZXIchvKPhy0bJTbPhhpUSRVFvEmRhSw0BriaMnTOSUEGCIlPILpyGzYAS+KF2rS+LUTyo6Q2bgD+L1CAmcBV7fZ7CTj0WQxpTJpcrAXCIo2t6GIy87hcACbwmRYYoff84D1Py+Ng0FymC1SLA0pkqSKtXGGO56Q+fcc/aRiKCzAg/F04OjnbASHoanH0M1u8JNSoZODra6qG8hf7kPlvWBfQaIkKv3iuFo9BdU4hYEouu1NHSZIKhdsVbl4nPzKGAppPoTsawXrkIfAP77e2lvjpPznaCDr+u/81SkLpbekzxxQ/6xej7bQcCy/oaHhFxi7eKSE36EJ/ZF2kgxytax2U9CdyrQIjN4f6JMnNVujzf2RXvnNPNlWOBc/+d3C7Gpfs="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000596 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
