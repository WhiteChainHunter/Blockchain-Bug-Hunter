# babylonlabs-io/babylon — Sealed Proof-of-Audit Index (`BAB-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `babylonlabs-io/babylon` (`v5.0.2`, pinned commit `174ea32c95ea1a3130802f530b9fd1a6ac43dbff`). All **16 verified findings** (`1 S0`, `2 S1`, `5 S2`, `7 S3`, `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`BAB-2026`** (fingerprint `SHA-256`: `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Protocol Architecture** | Bitcoin-Secured Cosmos SDK / CometBFT PoS L1 (BLS Checkpointing / BTC Staking, Go) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Embargo Window** | 6 months — Encrypted (`BAB-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **16** (`1 S0` · `2 S1` · `5 S2` · `7 S3` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`BAB-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000544`](../../../findings/BBH-2026-0-000544/REPORT.md) | `S0` Critical | `reported_private` | `e7d0069a81d52d8c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000544/REPORT.enc.json) |
| [`BBH-2026-1-000545`](../../../findings/BBH-2026-1-000545/REPORT.md) | `S1` High | `reported_private` | `be92ac831c5e9033...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000545/REPORT.enc.json) |
| [`BBH-2026-1-000546`](../../../findings/BBH-2026-1-000546/REPORT.md) | `S1` High | `reported_private` | `1d87531cfd641e17...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000546/REPORT.enc.json) |
| [`BBH-2026-2-000547`](../../../findings/BBH-2026-2-000547/REPORT.md) | `S2` Medium | `reported_private` | `ec56573ebfb810ed...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000547/REPORT.enc.json) |
| [`BBH-2026-2-000548`](../../../findings/BBH-2026-2-000548/REPORT.md) | `S2` Medium | `reported_private` | `c5209bd817350041...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000548/REPORT.enc.json) |
| [`BBH-2026-2-000549`](../../../findings/BBH-2026-2-000549/REPORT.md) | `S2` Medium | `reported_private` | `a5bfeed6f2f0dd59...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000549/REPORT.enc.json) |
| [`BBH-2026-2-000550`](../../../findings/BBH-2026-2-000550/REPORT.md) | `S2` Medium | `reported_private` | `929f81222ccc17b2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000550/REPORT.enc.json) |
| [`BBH-2026-2-000551`](../../../findings/BBH-2026-2-000551/REPORT.md) | `S2` Medium | `reported_private` | `72bc70dd0c452c6e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000551/REPORT.enc.json) |
| [`BBH-2026-3-000552`](../../../findings/BBH-2026-3-000552/REPORT.md) | `S3` Low | `reported_private` | `faa59d965ddfd14e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000552/REPORT.enc.json) |
| [`BBH-2026-3-000553`](../../../findings/BBH-2026-3-000553/REPORT.md) | `S3` Low | `reported_private` | `0c44cf544a67fa96...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000553/REPORT.enc.json) |
| [`BBH-2026-3-000554`](../../../findings/BBH-2026-3-000554/REPORT.md) | `S3` Low | `reported_private` | `e692537cb5636f64...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000554/REPORT.enc.json) |
| [`BBH-2026-3-000555`](../../../findings/BBH-2026-3-000555/REPORT.md) | `S3` Low | `reported_private` | `2573cfe0e955b254...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000555/REPORT.enc.json) |
| [`BBH-2026-3-000556`](../../../findings/BBH-2026-3-000556/REPORT.md) | `S3` Low | `reported_private` | `aac4256c5887209b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000556/REPORT.enc.json) |
| [`BBH-2026-3-000557`](../../../findings/BBH-2026-3-000557/REPORT.md) | `S3` Low | `reported_private` | `66c63a6e4a258724...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000557/REPORT.enc.json) |
| [`BBH-2026-3-000558`](../../../findings/BBH-2026-3-000558/REPORT.md) | `S3` Low | `reported_private` | `04dbae127ed750cb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000558/REPORT.enc.json) |
| [`BBH-2026-4-000559`](../../../findings/BBH-2026-4-000559/REPORT.md) | `S4` Info | `reported_private` | `dfa10f54ec02aa56...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000559/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
