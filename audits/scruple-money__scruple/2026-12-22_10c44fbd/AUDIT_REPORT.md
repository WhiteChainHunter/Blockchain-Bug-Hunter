# Scruple (`scruple-money/scruple`) 10-Layer White-Box Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer white-box security audit of `scruple-money/scruple` at pinned commit `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`). Upstream GitHub Private Vulnerability Reporting is disabled (`private-vulnerability-reporting: false`) on `scruple-money/scruple`. All `8` verified findings (`0 S0`, `3 S1`, `2 S2`, `2 S3`, `1 S4`) are reported upstream via one constructive public GitHub Issue per severity (defensive root cause and remediation only; zero weaponized exploit scripts).

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [scruple-money/scruple](https://github.com/scruple-money/scruple) |
| **Pinned Commit** | `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`) |
| **Protocol Architecture** | Post-Quantum UTXO L1 PoW (RandomX + LWMA-60) / SQIsign / Multisig Vaults / eCash |
| **Audit Date** | `2026-12-22` |
| **Upstream PVR Status** | `private-vulnerability-reporting: false` |
| **Total Confirmed Findings** | **8** (`0 S0`, `3 S1`, `2 S2`, `2 S3`, `1 S4`) |

- **Branch / PR Cross-Check**: Checked against open PR #53 (pool byte counter) and Issues #51/#55; zero overlap. Note: repository setting private-vulnerability-reporting is currently false despite SECURITY.md.

## Confirmed Findings Summary (Sorted by Severity)

| Finding ID | Severity | Layer(s) | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-1-000179`](../../../findings/BBH-2026-1-000179/REPORT.md) | `S1 High` | `L10` | gui/multisig_view.rs & src/wallet.rs: untrusted PartialTx.multisig_descriptors spoofs 'returns to vault' / [vault change] to conceal complete multisig vault theft |
| [`BBH-2026-1-000180`](../../../findings/BBH-2026-1-000180/REPORT.md) | `S1 High` | `L1, L3, L5` | src/chain.rs & src/p2p.rs: uncached LowWorkSideBranch runs full RandomX PoW & 256 MB cache rebuilds under global locks with zero ban score |
| [`BBH-2026-1-000181`](../../../findings/BBH-2026-1-000181/REPORT.md) | `S1 High` | `L2, L5, L8` | src/chain.rs & src/p2p.rs: unpenalized off-lock SQIsign verification CPU DoS amplification via two distinct replay vectors (MSG_TX_BUMP & non-standard multisig pubkey) |
| [`BBH-2026-2-000182`](../../../findings/BBH-2026-2-000182/REPORT.md) | `S2 Medium` | `L5` | src/p2p.rs & src/chain.rs: unsolicited fake DuplicateBlock / already_pending defeats IBD staller detection and spoofs verified_height |
| [`BBH-2026-2-000183`](../../../findings/BBH-2026-2-000183/REPORT.md) | `S2 Medium` | `L9, L10` | src/ecash/session.rs: incomplete TOCTOU re-validation of guardian_urls and syntax-only DNS check in EcashSession::auto_join_token_gateway |
| [`BBH-2026-3-000184`](../../../findings/BBH-2026-3-000184/REPORT.md) | `S3 Low` | `L9, L10` | src/pool.rs: pool miner idle-timeout reset on malformed/non-job frames, silent 0 H/s stall on nonce exhaustion, and unbounded job_tx channel |
| [`BBH-2026-3-000185`](../../../findings/BBH-2026-3-000185/REPORT.md) | `S3 Low` | `L10` | gui/src/wallet_store.rs: GUI wallet deletion leaves behind <wallet>.ecash/ sidecar directory containing plaintext meta.json and activity.json |
| [`BBH-2026-4-000186`](../../../findings/BBH-2026-4-000186/REPORT.md) | `S4 Info` | `L1, L5` | SPEC.md / src/chain.rs / src/params.rs: FSS-RBF >= vs exact-amount discrepancy and third-party VPS hostname in MAINNET_DNS_SEEDS |

## Verified Clean Highlights

- RandomX epoch/seed calculation, compact target math, LWMA-60 (`u128` clamped `[-6*T, 6*T]`), checked emission/tail floor (`500_000` grains), and dual-root (`txid` + `wtxid`) anti-CVE-2012-2459 Merkle validation.
- `scruple-sighash-v1` domain-separated BLAKE3 sighash committing to all spent UTXO amounts & `(addr_version, addr_hash)`, canonical SQIsign hints, exact FFI lengths, and all `unsafe` blocks verified safe.
- `redb` atomic `commit_block_atomic`, atomic `0600` temp-file+fsync wallet persistence, `/16` outbound peer diversity, Argon2id+ChaCha20-Poly1305 wallet crypto, and constant-time localhost `.cookie` RPC auth.
