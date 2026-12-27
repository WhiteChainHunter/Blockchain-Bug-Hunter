# [BBH-2026-1-000883] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000883` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`8b29a060`](https://github.com/powmachina/powmachina/commit/8b29a0609f750e429fd3f45179e505cdc8af4c5c) · [`v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `410e2b75014f99a0f7f21c955b9d958932e56319158618b139ba880775ae5155` |
| **Plaintext Size** | `4026` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000883",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 4026,
  "plaintext_sha256": "410e2b75014f99a0f7f21c955b9d958932e56319158618b139ba880775ae5155",
  "salt_hex": "1582b1b2980e2a6863ca50f7c16c097cfe12eed75fa575439d4c616d89ee3fd9",
  "nonce_hex": "6079142ee8cfbab966a38eba",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000883|2027-02-28T00:00:00Z|410e2b75014f99a0f7f21c955b9d958932e56319158618b139ba880775ae5155",
  "ciphertext_b64": "MNyU5xwEUAajjgb1OpiINg8GlzujNuS1SztICL/OalyHYoLov6sbEZQK/8Ww4JdlDzAnwDWulT0nMhAK2db8/N8+Hb2DnOTvorNR9eI+2xIW7Ba+Bz/uFc6rjLSy3S9ZhNozOpdpVDNHCkY+FQvNO0N4NHveXKdK83/ttw2lFJEyLLGBZcGs4bu4Di2oJmselPGQYsIwGrisX+tHT+dMOhH5udvWlsCz2ajvODPbVeJ4u2dI1XTjOGstMSBNit3A3vva8TGx3KHfaPWBmOS0MMK4vj48t/3YXu+uj3glGCHnEu1LJQPfd8Hb5Fe+1PMfoQZSOZ3I+wRiq0QXD4do5tE6bz31/940pHNjw2nbBCXOltBEOs6ZK73QWtPbDWDDwl5vjyemMBoNKoKLH8SmpkWiAqH3iHkNfeerdZA7fA78ipWWCmhs63aU6XKciYzinKfD1OTTGDhzb0C4JxqyTJWrf4QhYhHwX3qjjbvPz9O0cbDsCioEAMuEHhs+EuXA/Yc2AyhU4bfBpoTa1uz0ht9bPmKQ0eVy8g1L2d4rNWY33/kuKQgFCqV+Y8pDpX7j4yVNKchaHtxKhexpW92DYqpj9lY69zakC9AUzh2fec+dpZKq//drtypl2zzjiD2rKwREbLTCnwqKCacgC3PKcT9Fhzxa9X7WgqejpEYSL9aYKvRbDZdh+Fj7/k5ivxpRv4/1siMaKPzALZykQH6jn+qU+xqupxUdMFDt568zxxLCAJjhSJew7WyqqAke+sfBt3JsV7VFlzx1JuSJihfssZePNfpBuilMOliI82UG7hBETsM07rGoTmBsSgX7fMZQWrgslwpDHBETTf10v/lkKKuZuj5IRiSKIkaj6gRLArZFvGnfphPgux2sMkfshuiXS6g/VZRArC0XpDDMz1RrhXmwajdyJ6Tejz92OKvJKJKwqWzD736YSC4NQ9/dhf3AwmMcV6jWFXBSlwB6IYiCGl1zAiU+pOzfsW9pkWfOs4AX4iv8GZmLxbr/yX/ZJ8N2K3RbFXL3G6tdTxAXdo3DVZBk3OFuJYpYNrE++wZbNZ2ccJfnKyG6p2wolBqAkSmBBlvOZQGonjOI5PhkodSgO4QVEhLl9yWs17zZrx5PsmZtGb4QMyCdQwrao31TSBANHQG2Vz9ubUxXnmdEd4OFqZK6cO/rV8nrzhY7vx1yzh5iw17qZVrElK9+UqoBEHB4jgpBFY7IySkV3WurwlLm/X9CrvOJ8VqiDnD0kyP+/srF9GNc76oTMcAoY4TX1TiNwcQj/ouT+2wM6pgNt9PIT1RSXACuD36v83X1jKbCCPMQ8RhuLrf7o0MjjceKg/Rqwpsx7MH3s8Sb8G3bZXes8bPYk9KcuKRulzZIFiZLhBnUZdzjPgZEzfMrp1nG/Lcq3p/kC1Fpr52MxAvxUF8hou54zP4jzWFQoV2pnixiVUpFH7+TAnNWn98GSS7j6XykCjD66OFVA1eiCYDS/XpKlmEOrqU2gn9wtwidbXucEhiCJMz4ulqm+ODdifQAx8JDNu39Q38NxSigBlIMuPX8maToFWGZzXTGJGR0Ew3p/1Yq4VrsWz+t74hGruVJtcIHC4L/Vaa/PcN81tHOLXEbUseFsY/TLJ4H2M+UwGGt11LNlw3hS6hXPuicdLaRfwY6z4xrc4B7OlsDtQOMQNNA0PScS5K1kGEU0vOE6Byt4ZkBAAXCDikai6KvR1NhsRz6NrxrHqLR8AGz4Ld0JLF89WX4yRACzRALx9O/bvbmzvxPiHkuSh+eic5mE+BNqOuuZNGonRMfKd413brzvHnSN6wEyB2S7IOsTjstwm4qjFyZVjOoKYcG608jzLkiNws6233yKOcTSsCf8fFzyWaVWoz+O4xI+QRhNPSXAeWFVBmim6iQmkBvSPbunqd7MVPSMKW8oUrEOl8UPmTroVwflodSWl34lzjdJe0BaI5tGb/XoDCyJlXwKc5adobYGnet7cKzCUUtqKI6AJS9nsGrsjRZjo/MVN8fA+DxQw05nnku86xrYRIlp1DXWZh9BBBCRR6Jik/4jziE4JFx/88HiniLAVUfsDg6NdspyG8i9y9LCQ4W8EJgjLlY+vHGPV7g9fAN83XI6AtAfwcTwunteayfy3ez2r1WHtLEsN1QhkiWpfBT6zhJvNd2xSvD0CKIZ186/p/5k0nnGkU2pqhE8GRVBu5zi0mOgWRvsT9pIuHSIwE1OZIwDB+ZaXne21nOOAW9tlkSHgy+2Y/L6CaQ+nD1I/bhexTb0f8tSXIhYfnFRDSSrwwf1ZlagtBTRYg6MlYAAix7ZtHeDivglYLmh6kVu+5kzPkKR7oZ4bzrwx8hh4fBAYpdd59kFqBKjSbV8KZUMV/Rk+ceuW6rIUKiLsw7zXQFspCzSsQgS9ZS8YbGantt7qNaUNfz2mNKmobuh82ysbjfbxbYd/6sfWryFrMfyeptu46d8oAk+pXFfCQAslKw/LMWjAJEbDC7h8qeHMFG8tHec56dAAj0GnvV94+nd3wHXz7AIfJePGskAVP/RdPl/8HFRbrR3vwIWe32lqSPIeqaiQQZcXK/OTZyxE5C011kZusi2l2+3EDDxZR0JDov1mHv4+wNVN4bYaT5RNe+TIy/fQD/ihVh1M5OZBI6t3hp6zOHIpan6qiwBApTMu4slxgd4aSgtKdfkBU5qXb1N9eba+tbA0j6Tn6V5fTXqPcN6Sdxp3VCG7gUDS4pQ15Rf/0oF7yt4k/YHL4i7PWxoo/NIECcefvzO0Dp4Opevfpzmr2jdhRO3qBliP5r7+1In6Ubs23guPZmPuKHu42XDtADbSJVg79lQl1euoBnCOYY1er2wVYbNtiYxHYZFq6s/oNATUwlkTJVEr0zjgn7VtRV8Vc3J5QCRbX+M5Of3H0Q8RvYuda6TFdsamcyIUKGdI+fuYaqg0pdOI+Dd2g8v7IFBR4/TyzuK3a/d78+6KsTZZMzYv1MCDnSn8JjuRhoNTNXWkLBrxPO2z72f7C0hPo9BTFJWQdk7Se7/ot3HCGQ+ePeDXWzTJPCMpeUr2QFz3t/bduofzuuL0k4mjO7d+4mtqyZ4J/sJXJL2uNYj4qGKkYiTlIC8v3QSP69xFwkGHrHiV0TV7kI5nuNDHCe82OcXZ3b492pFyrJJh2xnpJ0Z6iAUFNs4p88X7VZNZbr16JKA/vGRyWf9qWjFvNGQVRxRktz5CX+bXqNH2polQBmD5qgNJx/C26oZRuGukN3HWR0z6hQzjrippcoojtOrDyHvQw9KRNlomfTF0sfpkaH6/Fa8EH8FCkb1m5xqKj3FCNNNN/FX5dwwwWVQaxOTp5VI87ddRMLmDlKrvQZ4S1KFcvqyFf94F0JntVO7tKoBlAyAbB/Cc9X6Oo/Wa0RXqK/5wRIsx5AzETNTye5d7IIc6w8h7pud9yNB8OMg9n6gmbiIuYwChWlUIhiYJYHi6Cm7eMRvFQ7wQ4Me41Fq8fVoFVMCzzxjRL79Ko80cD1K9V0660rGefjbX89yavYh/s/+pR1M7k5UqB0e6M7LMvJGmSqV/ZG6OeKBdMiuXQlSpZASFomzEhpZ2H8PN5kHYSJr1u6hOR7Nv/wTn19ud1M1jxB5GCGzyBrcIjEHu0Dc4LjKOf/03MK6umQ78/qhTxkDPeehR7vdG0ukZgej5/xBOijdecoC+wmXts8p2FCTDiqOb0ZlgcQ0A8cxIr64AlR7+ENKHEVtC6OKcO1CCiYLJkas080DxkY2VzC41FWM9kZEBIPVz/VV4tb+R5trW1ShK225eJX+MZUy2ynuAVfbUXHZ+J7/0ppl8Z37yn7oy76mqmUHV5oaPz495Rra0za1DahPNInvbF2HvRb897zDE2TYkvvlibpg0MW9QUYsGOKtR1bdohM07qSD93t0ThPDh3MhKTfRUp7bLst+SZ0JqB511B4uTuBcUjTMr1XnPrenzTD+d95qDfY4ZcLZVfSjasgKN8AzZ5iDaa8KMFI3JYgjGwHUOd+82QNaKNks3BX5FkjcuPr0Asu4FoY7cVjlMsERHunYrwMfrzyLJxCVX2xwob/1EgOY1+hEl3vRdB4JPE8R1bNaJ/B+vm604IXnyUSiDBwuHbtly6xRJp66h8YDULQzvIzvq06UM5qYUJHQlnDrTUcm1sFZBZUI0vt6snT7fs+nsluFBmUe+OE9NshKUnOXODT/OSVIvkBjTDL3NawiMw2Xg30aARNbIqgXkKcFUhvFqeFtJXaEyYPMG5JzSliMQ3hZ7xEWoLWDoH0PV+LUp11Nl5UHD26MxYYn5DDbAnQ7qPOyJSt21ik8jBevoBEFURsOi/XTrxPQhO6H/Umx2kGNkVI3KYHVWunGmwXoxI4I2DJSEAbVwwY3oNI7fOGT7ncZ+TiiWSz2yq7hefhYLnIwJf+flvLr3M25459gNfjwahsupg3VpAmRRnJA22S259s1GZOheZGZJO0dKh2dYPSOvhL4t8U1Ck12auzVq8G6pYaMYcjbRYJ+irj8imL4lr+WN7aP1Wuxf96Ha8ii5HND2if2bLIZwyCHC1EdU0l5dhna62mCN8JE5AKLwzAPmOkMHxWWkTF1KjQEHM7LkUCy+DnjFa7GVamPmjmOL/58LHdu/foS29FD5HPQN8C0D6LXl0z3xMWvkgI6XGdFDSQtwTwMxr2vzrzaIQpesPDkGqd+i5JtKbZsr7cT/eoGMlIdDkVEcMHl2kHPJReG1rjSgK2oXhtMRYDUku4S5CNOT0FMTUvf+EwMnIcO2byReaez9AC+EkmBDS7F9pMiUfxfNIQ1Et7cGvkYGTJsdWBzsLM6xIwOxDiCjJzd6RRFIin9NVVIF8EjJIf68M997PUpUX7UQv5it7tKpQkhEMDg2AqKivuZHK7uCD+FhjVAoMOkPT9v6Ycukee2i7dboDqiOOyIV1psgCZdzGNUXKCS2/6IQLTXQSU2D58g4oqxpmkRIbdF0JgVtP46W93TJ2VnEegNbGkFiufuzO5MbNyfl8TOV/1Z/YyqM5Kaed35574XojxYG4O/df2ip8Mnncsi5RtKcH47EKKWydOXtsXbOlpFyLfZeJZsVm7ufIkMcsZ5Ah+YQ+GigP8l2PgZJu9lFoeeQ/HM7v3p5XYZIR2zxs9ICp4sfbGAJr70qxWM11TwUvXbFOcwF7MCJOld5+Fb7mrHKAQ3yIP5cueZUYbxYJrrYnhsajeZJh0SYMOPCJNDc3S29kxOJBTksX3dnMdmPUlnkcnuzlDUXs8tgBxtExY59WDegSNSNo7xkYwLy320bVePfWLBhjDyhAe/MefRB+FPHVUpjfwrnicypa2cOEM7dbNq1KtqlSgZzFbtr07YhQWqgOjKclqCql793Yk7Zgb0Z5gNc+ft/YOIg=="
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000883 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
