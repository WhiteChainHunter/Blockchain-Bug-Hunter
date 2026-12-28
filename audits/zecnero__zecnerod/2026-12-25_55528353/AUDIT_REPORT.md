# zecnero/zecnerod — Sealed Proof-of-Audit Index (`ZMR-2026`)

> **Time-Locked Proof-of-Audit (Extended Embargo Until `2027-01-15`)**: Purely defensive 8-layer (`L1`–`L8`, `L1`–`L6` + `L8` active; `L7` N/A) white-box security & Lean 4.37.1 PoW soundness audit of `gitlab.com/zecnero` (`zecnerod` `mainnet-v1.0.2` @ `555283537f451f742ba244f65ff5292735c238c2` and companion ecosystem repos; 17/17 offline Rust/Go regression unit tests and Lean 4.37.1 PoW theorem passed). All **14 verified findings** (`1 S0` · `3 S1` · `9 S2` · `1 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`ZMR-2026`** (fingerprint `SHA-256`: `450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [zecnero/zecnerod](https://gitlab.com/zecnero/zecnerod) |
| **Pinned Commit** | `555283537f451f742ba244f65ff5292735c238c2` (`mainnet-v1.0.2`) |
| **Protocol Architecture** | Shielded-by-Rule Orchard-Only Privacy PoW L1 (Zebra Fork / RandomX v2 rx/zecnero2 / ASERT aserti3-2d / Halo2 Orchard, Rust & Go) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md security email |
| **Embargo Window** | 21 days (extended by maintainer request) — Encrypted (`ZMR-2026`), scheduled unlock **`2027-01-15`** |
| **Upstream Status** | **All 14/14 Acknowledged** via private security email on `2026-12-28` (maintainer review & fixes in progress) |
| **Total Verified Findings** | **14** (`1 S0` · `3 S1` · `9 S2` · `1 S3` — **all sealed**) |

## Sealed Findings Index (`ZMR-2026` · Unlockable `2027-01-15`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001047`](../../../findings/BBH-2026-0-001047/REPORT.md) | `S0` Critical | `acknowledged` | `44e6b0b9037485a4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001047/REPORT.enc.json) |
| [`BBH-2026-1-001048`](../../../findings/BBH-2026-1-001048/REPORT.md) | `S1` High | `acknowledged` | `90d7a2c591d2ba7a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001048/REPORT.enc.json) |
| [`BBH-2026-1-001049`](../../../findings/BBH-2026-1-001049/REPORT.md) | `S1` High | `acknowledged` | `7bc918fe7d4d3cfa...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001049/REPORT.enc.json) |
| [`BBH-2026-1-001050`](../../../findings/BBH-2026-1-001050/REPORT.md) | `S1` High | `acknowledged` | `4e9eeacbcb40d4a1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001050/REPORT.enc.json) |
| [`BBH-2026-2-001051`](../../../findings/BBH-2026-2-001051/REPORT.md) | `S2` Medium | `acknowledged` | `66c4ff2734a8cef2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001051/REPORT.enc.json) |
| [`BBH-2026-2-001052`](../../../findings/BBH-2026-2-001052/REPORT.md) | `S2` Medium | `acknowledged` | `1b2ee3fe6af94f8a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001052/REPORT.enc.json) |
| [`BBH-2026-2-001053`](../../../findings/BBH-2026-2-001053/REPORT.md) | `S2` Medium | `acknowledged` | `761b631755b0c0e7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001053/REPORT.enc.json) |
| [`BBH-2026-2-001054`](../../../findings/BBH-2026-2-001054/REPORT.md) | `S2` Medium | `acknowledged` | `cafd25ca7745064a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001054/REPORT.enc.json) |
| [`BBH-2026-2-001055`](../../../findings/BBH-2026-2-001055/REPORT.md) | `S2` Medium | `acknowledged` | `500d935b6cf1320c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001055/REPORT.enc.json) |
| [`BBH-2026-2-001056`](../../../findings/BBH-2026-2-001056/REPORT.md) | `S2` Medium | `acknowledged` | `a6fa3cacd48ed1e7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001056/REPORT.enc.json) |
| [`BBH-2026-2-001057`](../../../findings/BBH-2026-2-001057/REPORT.md) | `S2` Medium | `acknowledged` | `104cff70a9b51dc6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001057/REPORT.enc.json) |
| [`BBH-2026-2-001058`](../../../findings/BBH-2026-2-001058/REPORT.md) | `S2` Medium | `acknowledged` | `8726084f357368cb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001058/REPORT.enc.json) |
| [`BBH-2026-2-001059`](../../../findings/BBH-2026-2-001059/REPORT.md) | `S2` Medium | `acknowledged` | `71412055e321d5c8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001059/REPORT.enc.json) |
| [`BBH-2026-3-001060`](../../../findings/BBH-2026-3-001060/REPORT.md) | `S3` Low | `acknowledged` | `66a4cdf1f608b2ef...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001060/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```
