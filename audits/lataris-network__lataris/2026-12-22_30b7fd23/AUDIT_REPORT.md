# Lataris (`lataris-network/lataris`) 10-Layer White-Box Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer white-box security audit of `lataris-network/lataris` at pinned commit `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`). All `5` live-mainnet `S0`/`S1` findings are submitted privately via GitHub Private Vulnerability Reporting (bundled by severity) and published here as **AES-256-GCM sealed ciphertexts** (`LTR-2026`, 128-byte key, 7-day coordinated disclosure window unlocking `2026-12-29`). The remaining `12` `S2`–`S4` findings are reported upstream via one constructive public GitHub Issue per severity and published defensively below.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Protocol Architecture** | Post-Quantum L1 PoW (RandomX-LTR + ASERT) / ML-DSA-65 / Hybrid ML-KEM-768+X25519 P2P / Atomic Swaps |
| **Audit Date** | `2026-12-22` |
| **Upstream PVR Status** | `private-vulnerability-reporting: true` |
| **Remediation Status** | **All 17/17 Fixed** on `2026-12-24` in [`73312e0f`](https://github.com/lataris-network/lataris/commit/73312e0fce8bdc542b8cf843816ab3219049c616) ([`v0.1.1` patch 6](https://github.com/lataris-network/lataris/releases/tag/v0.1.1) + follow-up patch 9 [`4689780b`](https://github.com/lataris-network/lataris/commit/4689780b57e2c1b0d747beed6d03327484550749) on `2026-12-27` for `000144`/`000149`/`000150`); 5 S0/S1 dossiers remain sealed until `2026-12-29` |
| **Total Confirmed Findings** | **17** (`1 S0`, `4 S1`, `6 S2`, `5 S3`, `1 S4`) |

- **Branch / PR Cross-Check**: Filtered against docs/KNOWN_ISSUES.md (zero overlap) and 0 open PRs; LTR-10 (BBH-2026-2-000145) root-causes open Issue #14.

## Confirmed Findings Summary (Sorted by Severity)

| Finding ID | Severity | Layer(s) | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-0-000136`](../../../findings/BBH-2026-0-000136/REPORT.md) | `S0 Critical` | — | Embargoed (Sealed) |
| [`BBH-2026-1-000137`](../../../findings/BBH-2026-1-000137/REPORT.md) | `S1 High` | — | Embargoed (Sealed) |
| [`BBH-2026-1-000138`](../../../findings/BBH-2026-1-000138/REPORT.md) | `S1 High` | — | Embargoed (Sealed) |
| [`BBH-2026-1-000139`](../../../findings/BBH-2026-1-000139/REPORT.md) | `S1 High` | — | Embargoed (Sealed) |
| [`BBH-2026-1-000140`](../../../findings/BBH-2026-1-000140/REPORT.md) | `S1 High` | — | Embargoed (Sealed) |
| [`BBH-2026-2-000141`](../../../findings/BBH-2026-2-000141/REPORT.md) | `S2 Medium` | `L3, L7` | ltr-chain: non-atomic persistence in Chainstate::invalidate_block and missing failed-tip check in Chainstate::load leave FAILED|MANUAL block as active tip across restarts |
| [`BBH-2026-2-000142`](../../../findings/BBH-2026-2-000142/REPORT.md) | `S2 Medium` | `L9` | ltr-maker / ltr-swap: missing IPv6 /48 accounting, non-evicting O(N^2) RateLimiter, lock-held RPCs, premature index fsync, and unbounded axum::serve allow swap-book lockout |
| [`BBH-2026-2-000143`](../../../findings/BBH-2026-2-000143/REPORT.md) | `S2 Medium` | `L8` | ltr-mempool: non-atomic RBF replacement evicts high-fee CPFP packages before POL-7 size trimming and ignores combined package feerate |
| [`BBH-2026-2-000144`](../../../findings/BBH-2026-2-000144/REPORT.md) | `S2 Medium` | `L10` | ltr-wallet / ltr-wallet-web: untrusted wallet service (addr_sync) can permanently brick browser vault via release-mode u32 height overflow panics and infinite pagination |
| [`BBH-2026-2-000145`](../../../findings/BBH-2026-2-000145/REPORT.md) | `S2 Medium` | `L10` | ltr-miner: pool miner stops submitting shares due to missing TCP keepalive/read watchdog, unconditional job.stale lockout on rejected block hits, and unflushed share queue (Open Issue #14) |
| [`BBH-2026-2-000146`](../../../findings/BBH-2026-2-000146/REPORT.md) | `S2 Medium` | `L5` | ltr-p2p: orphan transaction pool keyed by Txid (not Wtxid) with global FIFO eviction allows witness-malleation poisoning and compact-block disruption |
| [`BBH-2026-3-000147`](../../../findings/BBH-2026-3-000147/REPORT.md) | `S3 Low` | `L1, L3, L7` | ltr-p2p: [P2P-19] pre-sync TooLong limit uses fork.time instead of MTP(fork), falsely rejecting consensus-valid competing chains |
| [`BBH-2026-3-000148`](../../../findings/BBH-2026-3-000148/REPORT.md) | `S3 Low` | `L5` | ltr-p2p: unbounded Handler::txs_requested map with O(N) disconnect retain on the single P2P handler thread |
| [`BBH-2026-3-000149`](../../../findings/BBH-2026-3-000149/REPORT.md) | `S3 Low` | `L5` | ltr-p2p: synchronous unthrottled per-block redb reads and SHA-256d hashing in on_getcfheaders / on_getcfcheckpt (--blockfilterindex) |
| [`BBH-2026-3-000150`](../../../findings/BBH-2026-3-000150/REPORT.md) | `S3 Low` | `L9` | ltr-pool: unconditional s.errors = 0 reset on any valid minimum-work share permits persistent ~3.7x light-mode RandomX CPU amplification |
| [`BBH-2026-3-000151`](../../../findings/BBH-2026-3-000151/REPORT.md) | `S3 Low` | `L8` | ltr-node / ltr-mempool: Node::submit_tx executes ML-DSA-65 / SLH-DSA witness verification while holding the global Node::state mutex |
| [`BBH-2026-4-000152`](../../../findings/BBH-2026-4-000152/REPORT.md) | `S4 Info` | `L1` | ltr-consensus / docs/SPEC.md: three minor specification vs implementation discrepancies (Params::subsidy(0), [DIFF-1] bit-width note, [POW-1] negative/zero error variant) |

## Verified Clean Highlights

- ML-DSA-65 (`ml-dsa 0.1.3`), SLH-DSA (`0.2.0`), ML-KEM-768 (`0.3.8`) + X25519 hybrid encrypted P2P transport with FIPS 203 modulus validation, HKDF transcript binding, directional keys, and AuthBudget pre-auth caps.
- BIP-340-style tagged hashes, `SighashCache` binding all inputs/amounts/locks/genesis, Policy Tree domain separation, Merkle anti-CVE-2012-2459, ASERT `i128`/`U512` fixed-point math, RandomX-LTR v2.0.1, and Kani-proven 21M emission/UTXO rules.
- `ltr-rpc` / `ltr-explorer` / `ltr-faucet` rate limiting & Host guards, Argon2id+ChaCha20-Poly1305 wallet + SLIP-39 GF(256) splitting, webhook single-resolution SSRF pinning, and Tauri desktop CSP/IPC sandbox.
