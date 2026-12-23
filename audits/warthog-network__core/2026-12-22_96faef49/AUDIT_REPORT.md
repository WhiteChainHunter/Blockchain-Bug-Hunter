# Warthog (`warthog-network/core`) 10-Layer White-Box Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer white-box security audit of `warthog-network/core` at pinned commit `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`). All `16` live-mainnet `S0`/`S1` findings are submitted privately via GitHub Private Vulnerability Reporting (bundled by severity) and published here as **AES-256-GCM sealed ciphertexts** (`WRT-2026`, 128-byte key, 7-day coordinated disclosure window unlocking `2026-12-29`). The remaining `10` `S2`–`S4` findings are reported upstream via one constructive public GitHub Issue per severity and published defensively below.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Protocol Architecture** | Account-Based L1 PoBW (Janushash CPUxGPU) / BlitzSync / C++23 From-Scratch Node |
| **Audit Date** | `2026-12-22` |
| **Upstream PVR Status** | `private-vulnerability-reporting: true` |
| **Total Confirmed Findings** | **26** (`9 S0`, `7 S1`, `6 S2`, `3 S3`, `1 S4`) |

- **Branch / PR Cross-Check**: Official release Dockerfiles run meson --buildtype=release without -Db_ndebug=true, leaving assert() active (SIGABRT) in production binaries; 0 open PRs.

## Confirmed Findings Summary (Sorted by Severity)

| Finding ID | Severity | Layer(s) | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-0-000153`](../../../findings/BBH-2026-0-000153/REPORT.md) | `S0 Critical` | `L1, L2, L6` | Encrypted S0 Critical Advisory — Transaction Replay Protection & Consensus Layer (WRT-2026) |
| [`BBH-2026-0-000154`](../../../findings/BBH-2026-0-000154/REPORT.md) | `S0 Critical` | `L1, L3, L4, L5, L6` | Encrypted S0 Critical Advisory — Leader SignedSnapshot Authentication Layer (WRT-2026) |
| [`BBH-2026-0-000155`](../../../findings/BBH-2026-0-000155/REPORT.md) | `S0 Critical` | `L4, L5` | Encrypted S0 Critical Advisory — P2P BatchreqMsg Deserialization Layer (WRT-2026) |
| [`BBH-2026-0-000156`](../../../findings/BBH-2026-0-000156/REPORT.md) | `S0 Critical` | `L4, L5` | Encrypted S0 Critical Advisory — P2P PeerChain State Machine Layer (WRT-2026) |
| [`BBH-2026-0-000157`](../../../findings/BBH-2026-0-000157/REPORT.md) | `S0 Critical` | `L5` | Encrypted S0 Critical Advisory — BlitzSync Header Verification Layer (WRT-2026) |
| [`BBH-2026-0-000158`](../../../findings/BBH-2026-0-000158/REPORT.md) | `S0 Critical` | `L4, L5` | Encrypted S0 Critical Advisory — BlitzSync HeaderDownload State Integrity Layer (WRT-2026) |
| [`BBH-2026-0-000159`](../../../findings/BBH-2026-0-000159/REPORT.md) | `S0 Critical` | `L4, L5` | Encrypted S0 Critical Advisory — Libuv Asynchronous Networking Memory Safety Layer (WRT-2026) |
| [`BBH-2026-0-000160`](../../../findings/BBH-2026-0-000160/REPORT.md) | `S0 Critical` | `L4, L10` | Encrypted S0 Critical Advisory — Public HTTP API Memory Safety Layer (WRT-2026) |
| [`BBH-2026-0-000161`](../../../findings/BBH-2026-0-000161/REPORT.md) | `S0 Critical` | `L4, L10` | Encrypted S0 Critical Advisory — Stratum Server Memory Safety Layer (WRT-2026) |
| [`BBH-2026-1-000162`](../../../findings/BBH-2026-1-000162/REPORT.md) | `S1 High` | `L1, L2, L8, L9` | Encrypted S1 High Advisory — Reorg Rollback & BlockGenerator Reliability Layer (WRT-2026) |
| [`BBH-2026-1-000163`](../../../findings/BBH-2026-1-000163/REPORT.md) | `S1 High` | `L1, L2, L8, L9` | Encrypted S1 High Advisory — ChainDB Stage Commit & Pruning Integrity Layer (WRT-2026) |
| [`BBH-2026-1-000164`](../../../findings/BBH-2026-1-000164/REPORT.md) | `S1 High` | `L1, L2, L3` | Encrypted S1 High Advisory — Build Configuration & Side-Effecting Assert Layer (WRT-2026) |
| [`BBH-2026-1-000165`](../../../findings/BBH-2026-1-000165/REPORT.md) | `S1 High` | `L4, L10` | Encrypted S1 High Advisory — HTTP API Parsing & Memory Bounds Layer (WRT-2026) |
| [`BBH-2026-1-000166`](../../../findings/BBH-2026-1-000166/REPORT.md) | `S1 High` | `L4, L5` | Encrypted S1 High Advisory — P2P AddressManager Memory Safety Layer (WRT-2026) |
| [`BBH-2026-1-000167`](../../../findings/BBH-2026-1-000167/REPORT.md) | `S1 High` | `L5` | Encrypted S1 High Advisory — BlitzSync Stage & Fork Probing Layer (WRT-2026) |
| [`BBH-2026-1-000168`](../../../findings/BBH-2026-1-000168/REPORT.md) | `S1 High` | `L4, L5, L8` | Encrypted S1 High Advisory — P2P Relay Rate-Limiting & Codec Layer (WRT-2026) |
| [`BBH-2026-2-000169`](../../../findings/BBH-2026-2-000169/REPORT.md) | `S2 Medium` | `L1` | warthog-core: inverted tmax > tnew comparison in TimestampValidator::append permanently disables the anti-time-drop consensus rule |
| [`BBH-2026-2-000170`](../../../findings/BBH-2026-2-000170/REPORT.md) | `S2 Medium` | `L2, L4, L10` | warthog-core: BodyView::merkle_root() called before BodyView::valid() (SIGABRT/uninitialized read) & uninitialized stack read in GET /tools/janushash_number/:headerhex |
| [`BBH-2026-2-000171`](../../../findings/BBH-2026-2-000171/REPORT.md) | `S2 Medium` | `L10` | warthog-core: wallet plaintext 0644 private key storage, no zeroization, URL-path privkey endpoint, and unchecked optional dereference in api_call.cpp |
| [`BBH-2026-2-000172`](../../../findings/BBH-2026-2-000172/REPORT.md) | `S2 Medium` | `L8` | warthog-core: Mempool BalanceEntry leak, broken RBF clearSum balance check, and CompactUInt::next() overflow SIGABRT |
| [`BBH-2026-2-000173`](../../../findings/BBH-2026-2-000173/REPORT.md) | `S2 Medium` | `L5, L9` | warthog-core: outbound peer ban DB bypass, unbounded peers.db log growth, and BlockCache GC early-return leak / same-tick assert |
| [`BBH-2026-2-000174`](../../../findings/BBH-2026-2-000174/REPORT.md) | `S2 Medium` | `L4, L10` | warthog-core: cross-thread data races (Connection::state, APIHeadRequest, APIMiningRequest), HTTP response pointer ABA, unbounded public _miningCache, and startup global_init race |
| [`BBH-2026-3-000175`](../../../findings/BBH-2026-3-000175/REPORT.md) | `S3 Low` | `L2, L3` | warthog-core: txhash omits fromAddress (cross-sender txhash collisions hiding txs in lookup_history) & non-canonical <1024 E8 CompactUInt fee malleability |
| [`BBH-2026-3-000176`](../../../findings/BBH-2026-3-000176/REPORT.md) | `S3 Low` | `L1, L2, L9` | warthog-core: leader-node assert crash on fork, ChainDB::get_block reading ROWID instead of height, and TargetV2::MaxTargetHost / Worksum mismatch |
| [`BBH-2026-3-000177`](../../../findings/BBH-2026-3-000177/REPORT.md) | `S3 Low` | `L4` | warthog-core: Reader pointer-addition UB bounds check and CLI parse_port / IPv4::parse edge cases |
| [`BBH-2026-4-000178`](../../../findings/BBH-2026-4-000178/REPORT.md) | `S4 Info` | `L1, L4` | warthog-core: unused off-by-one OOB Headerchain(const Headerchain&, Height) copy constructor |

## Verified Clean Highlights

- Janushash PoBW (`Janus1`–`Janus8`) uses deterministic pure-integer `CustomFloat` and portable software `verusclhash_sv2_2_port`/`haraka512_port` (zero IEEE-754 floats).
- Emission halving (`halvings >= 64` guard), `Funds` overflow/`<= MAXSUPPLY` checks, and `BlockApplier::Preparer::prepare()` monetary conservation verified sound.
- SQLite queries exclusively use bound prepared statements (no SQLi), `ChainDBTransaction` restores `ChainDB::Cache` on rollback, P2P framing enforces `size_bound()` + SHA-256 checksum, and default local RPC binds `127.0.0.1:3000`.
