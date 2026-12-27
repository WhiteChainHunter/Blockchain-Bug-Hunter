# [BBH-2026-2-000908] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000908` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 35 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-01-31`) |
| **Disclosure Channel** | Resolved upstream in [armaxcoincore/armax-coin#96](https://github.com/armaxcoincore/armax-coin/pull/96) |
| **Current Status** | `fixed` ([PR #96](https://github.com/armaxcoincore/armax-coin/pull/96) · `8dcda7e6`) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b13b05144e1810b3fc12b63cac0b5b00b81730f45c974e1defa54a303fefc8b3` |
| **Plaintext Size** | `2506` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000908",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 2506,
  "plaintext_sha256": "b13b05144e1810b3fc12b63cac0b5b00b81730f45c974e1defa54a303fefc8b3",
  "salt_hex": "45b0b0e79a3556a0ff800370b5b35e98c03dc661c773c0ba544445842fed9fee",
  "nonce_hex": "5a16b9dcc71549b16fee1ebe",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000908|2027-01-31T00:00:00Z|b13b05144e1810b3fc12b63cac0b5b00b81730f45c974e1defa54a303fefc8b3",
  "ciphertext_b64": "qUU+1t/Ict/q9oO9WyixL0r0WkUURq8kr6SMorTQs4EjT5bV97JNoxLzU3Ot6WAm0SOD2PMVF5V16AGUiJgsMu9ywy2OaT2eesQwmiJxNQEgSKPY0miQ/qh+w715Th2c4IMzLuIeQnkn6JVVT0ftkSsnIZso5rR9gXC4Vy+a+rOWarSVzRB75xaMD6dkjLNTB7J+8m4MluFfkVstiFP7LdOB72dO1bSfarW1FdrhozYGk90p63FYTq1kfnywiUdyPKOjadFq20o17G2MMb/YIYMytwqCucPnUw6RxyZ8KFB0Uy4C3cSUo+iYq9SP5d6BsDWzR5OCEqn0e5rp3d18/lbyz8qkzfJSNA0/+f+D/+N8idZDcU3E0y4zej1Umw1MYTKYphyp201xLBp8IazVNxvxYVLibJAb4D8+RZpx7YMbl0txBAOMu8QRgyqUlfCZr33+bjeiFS2xCccn4UWvnRY/KYlvfsQ8zlxR1IL8USARzdvdjveZ6HJL8tmqcq+6OlqGZLDMeY3rgXljRJwzspkOil7OrUU2wURennBpbbyvRZXda8kmX60XVcrnYF2LaWCU6NwyHgBmGpMFVgc6heh1Xg22rwX9up4NOuOIktBnVC5pRRymeTAWMOfFFCLd6xnOQmwjsKPqb5s4I+4ddyNNlzQm8A4HB+nLh491aV+gIl9VrLjFQgmfLhIhczOnUaTmq3NoTBLJUEWyro9ZMP95RFR+h2+/K8Zn1F8b1/Vq9qqC+w4vu/+X9Y3wVkPyKw+jl9cLfi0UTY30Z1a6srwdtAuOM/kBok6zse5MnFx70qHxyZFe30N1G9HpEJZj8b79aMWhysa5zmsq5aiM5P+s+YrT4Lvd8ayEg7I3xZdb1D1r77sIZM7Qcr09xFVzuegyvRVUhCMOkMFFsYRWM1qng9PRFE1zvGurTSNULxwbFiMUUkXSYGjZMi5a8QhiPghceNBODO4Bi0Ey6/AB0XBY1I+J6ME2pnwx0Cc649ELGspMzR7fniIbsQDsSihk/nfYDPFDLFxJtS5FeBm9c6c3qObStD313WiJcI09rsVaWOoQkfd/5AiAxNnL5ZvSXLtwDgKu3mc5ENcZVQnofN0QWO6Mh7H2J4iC2Ztz9L1w438LKZY/PVz3dnfI2RTGgwzH3uB9aRpoqU9mM98asUul1cWzEN+sAPNmyGeXaTGVS7P7HcSQVT+0+IUTUjjMnVUI57Bi+jeC4goeFQj8WRvnzLYuFeVEW1H8bf+dng9uwenQcfor4BY1QhyyAXRASXb6zs8pAaRmMHXjQU7eva6eGkmW6BBU7TcukwxSbNj7Z7+fl6wDEh4Q/mdJmYaUILVubY9iMw+rjn+nKyXmnIlZHU2H8GmDE+t9oD7mXx5/V3XNVQcoKojwJEfhN9HqUeowfHrKAFVdeNEQIUzFHzajN+3C4OjVHO9urfsZOejuEzIhuhx2mOaiqF1mO26K3qua4MK6vbR4t3OqD274RXath3V3VIbncX0zy1Z0uCcWt4QEivO76MU9T4G6m+mpPQRr4luxWhfplmIh7ILdRZpVLp7H06omhoEDrQA+vKygXzlfS5HWc6TrWF7j7BhhhO0YOPEXY1c8qIGBEqEHr7X1QjBkiXLYVt3VWld5CJwthCFJMP+pA4jmPtQ+6FJ9ivjuPXdOmKc+sNBbfOl1svDOlckvu/uap9Ah7b4YZYlZb6eyE01GyTJHjUSf53WFyTrPAKG+CwHDIn2/S3q9YvQ3DU6h6CSm51QOGddxWCo5lAfhb6zctq2mPwFt8qgU6yQu95X+s9IzT7wagOMWcPmmDLKuuYDwlpSPjXTZCePkKCJlYo2DOxxhZX3XFRXuvhIxnwBkrv32SBvRn2Y/9P3JpmWtBVHao8uwxo5UdWJSE+KMOUlRgcSm2bgnCzByHm2ra5llIZZWetI/Q4N7lgylcZvLm8dlrxNxOZj8b783LrhixjMHBXCQr1ud1odhYa0Re6p67oZJ8zYocFPU9pkJB3iBNWS85k+H61gcNaqjkurNiNgVr2QBrpO7gfEIA4CStF6qaE54GMYo459wHcwiV2Fhk4OEiy4yGFLg/2bQTdLlCzSS5d5rE+PQTrAyDaXFdK9rw99MuvpyIpt03DWZ4MUNTQTwb7Er9GBHTALW20ycjaUOutgor0Ih2ktMkcP9q9dnmqQ+XD7uL0Cqi9na0GOvrArU9p2UnMrukjbcPEX0lHiy6c8T7Yg7K43BfmE0rZHkvpJA0ORoi90wIIYOv3CAPc+eWEv0fIAAP8yS9y1jr6EWf/D9Gw2IHJ6cxWB4cb+2KfZQ7u3gJf4g7/Rmg0exxLIpFO5aIeAa4CnC5GSFnJNGstphKfl5U4mU2VWLjmzfswzytFoKmE/tXbOA/WhgIzlpq8Tgcsc7szD3tsHSwrNCR1txG4h5Al2twIpCjI6ISa3flyKE3XS6IVIJXswcRe8kCp+IwDDn3ZN/UB34Tp1Z8dQnOvDH4Yi+l1fSbQeiz25NBs8enarjNw5kmYchYCnMYuTjPMY8hGTpGY8Hua84Z9rQNEtnp0D6tyNkmAtNP1psl6POCN84CvqanbwCdjO29OoRTx3mLhCindBpvO1uhJ1qYAppu5fP6dFkDcXbdkwfAYWsvg3jXELIyv2n6bHayDZ41AjONS6xebnl06DR8al4bbE73TxXkBuLxFmS5RwLTscNZqh1n6lU5tit9OQZbmQE7oCLgNApSc0Brj8K5siaqrQSO0ZKCmaqBNBuu7vU5KWe4ufu5vW/faADhSGpNRzNgShx3tM0apz52x+IO79oUymwVYKsAaI6zEoRdH7kQ0OddMsKzA2Hj0ttatEfSA7qNYSrxmzkOEtjzO8OwTzvQzkK7bZuDrmudEO/IEgL052ZYsclJkd3pzPK0VJys37Y03lUQitplHNXnFZV8IHOy24YkFxu07v/AhnCXn0OxfV+8emPFvmTNiEo2mHFFVu4EDAz+VsIyll+IKp212oCAlCC4UsVuFs2keeORm1euF17+Sp2M/M8m7inZmp0/u3Lcp32dGPtiul1guywQ7HyVEVhjPRGDt1BgcyUoWRSpau0GM5UWO2hc3vTvoRom6Ej7LJC26ulCCcnjym48o1475wf7S65xebq33LKDhVQC4X4yY1xDY2NRc2huMZEDCElwTUDQkUWV6gS5gl4GEAGRUwgYJdbrrHzni/lbWxt/W5H4rxp3Hckgyh2FbDQDgOJsoLLpuU/xp/Vb7ldoLGJmz3N/ehjXdu8ShZGBJZDN2/7s/w5NJ197OL3rbAqnP1o6b4GL9PeXH2v2FupF65B+ALZiSmi4+DPnu+U3PJow2SdiKcui0dfqI8isk62hUQ="
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000908 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
