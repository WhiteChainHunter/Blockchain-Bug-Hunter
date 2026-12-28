# availproject/avail — Public Security Audit Report (`AVL-2026`, Disclosed 2026-12-28)

> **Upstream Closure & Early Public Disclosure (`Ack · Disputed`)**: Purely defensive white-box security audit of `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b21e920ce43818c817d33a3c1493256`). All **15 verified findings** (`2 S0`, `3 S1`, `7 S2`, `2 S3`, `1 S4`) were originally sealed on `2026-12-23` under 128-byte AES-256-GCM key **`AVL-2026`** (scheduled embargo through `2027-06-23`) and reported privately via GitHub Private Vulnerability Reporting. On **`2026-12-28`**, upstream maintainer `@prabal-banerjee` reviewed and **closed** the private advisory, stating that the team does not consider these to be live vulnerabilities and directing any disputed items to Immunefi. Following explicit upstream closure, all 15 advisories were unsealed and publicly disclosed on `2026-12-28` with status **`Ack · Disputed`** (upstream acknowledged receipt and declined as non-vulnerabilities; **not** a researcher false-positive retraction).

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |
| **Protocol Architecture** | Modular Data Availability L1 (BABE/GRANDPA / KZG Kate Commitments / Vector Bridge, Rust) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Private Disclosure** | `2026-12-23` via GitHub Private Vulnerability Reporting (Advisory ID withheld) |
| **Upstream Response** | `2026-12-28` — Reviewed & closed by `@prabal-banerjee` (*"not live vulnerabilities"*, redirected to Immunefi) |
| **Public Disclosure** | **`2026-12-28`** — Unsealed early from `AVL-2026` (original embargo `2027-06-23`) |
| **Total Verified Findings** | **15** (`2 S0` · `3 S1` · `7 S2` · `2 S3` · `1 S4` — **all `Ack · Disputed` · Public**) |

## Findings Index (`AVL-2026` · Unlocked `2026-12-28`)

| Finding ID | Severity | Layers | Status | Proof-of-Audit SHA-256 | Title |
| :--- | :---: | :---: | :---: | :---: | :--- |
| [`BBH-2026-0-000529`](../../../findings/BBH-2026-0-000529/REPORT.md) | `S0` Critical | `L2, L3, L8` | Ack · Disputed | `6df8753842327545...` | Complete KZG Commitment / DA Verification Bypass (`get_faulty_header` Self-Validation) and Arbitrary Grid Dimension Forgery in `da_block_import` |
| [`BBH-2026-0-000530`](../../../findings/BBH-2026-0-000530/REPORT.md) | `S0` Critical | `L1, L2` | Ack · Disputed | `18330ce30724a4d9...` | Pausing `Vector::send_message` via `TxPause` / `BaseCallFilter` Bypasses `failed_send_message_txs`, Committing Unbacked Bridge Transfers to `data_root` (Total Ethereum Bridge Drain) |
| [`BBH-2026-1-000531`](../../../findings/BBH-2026-1-000531/REPORT.md) | `S1` High | `L3, L5` | Ack · Disputed | `3d257985ce1ce958...` | Process-Global `MEM_TMP_STORAGE` Static `RwLock` Enables Zero-Cost Remote `state_call` Block-Import DoS and Validator Authoring/Import Consensus Race |
| [`BBH-2026-1-000532`](../../../findings/BBH-2026-1-000532/REPORT.md) | `S1` High | `L1, L5` | Ack · Disputed | `0cf92bcec3c910b0...` | `CheckBatchTransactions` Omits `Utility::as_derivative`, Enabling Permissionless O(N^2) Block-Execution DoS in `MemoryTemporaryStorage::update` and Silent Bridge Fund Stranding |
| [`BBH-2026-1-000533`](../../../findings/BBH-2026-1-000533/REPORT.md) | `S1` High | `L1, L3` | Ack · Disputed | `a9acc78f5453c72f...` | Missing Once-Per-Block Guard on `DispatchClass::Mandatory` Post-Inherent `failed_send_message_txs` Enables ~1.05M-Extrinsic Overweight Block DoS |
| [`BBH-2026-2-000534`](../../../findings/BBH-2026-2-000534/REPORT.md) | `S2` Medium | `L2` | Ack · Disputed | `f65a5931c0094001...` | `RlpNodeCodec::decode_plan` Omits `NodeHandlePlan::Inline` Decoding for Embedded Ethereum MPT Nodes (< 32 Bytes), Breaking Valid EIP-1186 Bridge Proofs |
| [`BBH-2026-2-000535`](../../../findings/BBH-2026-2-000535/REPORT.md) | `S2` Medium | `L1` | Ack · Disputed | `9e0a19d22f21c303...` | `ProxyType::NonTransfer` Fails to Filter `RuntimeCall::Vector(..)`, Allowing Non-Transfer Proxies to Permanently Destroy Derivative/Committee-Account Funds |
| [`BBH-2026-2-000536`](../../../findings/BBH-2026-2-000536/REPORT.md) | `S2` Medium | `L1, L3` | Ack · Disputed | `0a100c033ea8706f...` | Runtime STF Does Not Enforce Presence of `Vector::failed_send_message_txs` Post-Inherent |
| [`BBH-2026-2-000537`](../../../findings/BBH-2026-2-000537/REPORT.md) | `S2` Medium | `L1` | Ack · Disputed | `10509d9b734598f6...` | `Vector::send_message` Signed via Non-`MultiAddress::Id` Locks Funds On-Chain While Silently Dropped From `bridge_root` |
| [`BBH-2026-2-000538`](../../../findings/BBH-2026-2-000538/REPORT.md) | `S2` Medium | `L3, L5` | Ack · Disputed | `11c48d153a322cdc...` | `Kate::ensure_block_finalized` Only Checks Block Height, Serving Proofs for Non-Canonical / Orphaned Fork Blocks |
| [`BBH-2026-2-000539`](../../../findings/BBH-2026-2-000539/REPORT.md) | `S2` Medium | `L5, L8` | Ack · Disputed | `f0aebd580855d829...` | Uncached Synchronous Kate RPC Computation on Tokio Async Workers + MultiProof Amplification & Shared Global Rayon Pool Starvation |
| [`BBH-2026-2-000540`](../../../findings/BBH-2026-2-000540/REPORT.md) | `S2` Medium | `L5` | Ack · Disputed | `49e9f96a871e6cb2...` | Always-Enabled `system_fetchExtrinsicsV1` Holds Global `std::sync::Mutex` Across Blocking DB I/O and ~10 MiB Hex Encoding/Clones |
| [`BBH-2026-3-000541`](../../../findings/BBH-2026-3-000541/REPORT.md) | `S3` Low | `L1, L5` | Ack · Disputed | `d837f1ebea149761...` | Broken `pallet_vector` Benchmarks Leave `send_message_arbitrary_message` and `execute_arbitrary_message` Unscaled by Payload and Merkle Proof Size |
| [`BBH-2026-3-000542`](../../../findings/BBH-2026-3-000542/REPORT.md) | `S3` Low | `L1` | Ack · Disputed | `684c4a5759bb0663...` | `CheckBatchTransactions` Omits `DataAvailability::submit_data` Checks in `Proxy`, `Multisig`, and `Scheduler` |
| [`BBH-2026-4-000543`](../../../findings/BBH-2026-4-000543/REPORT.md) | `S4` Info | `L1` | Ack · Disputed | `447237a3eee49e64...` | `ExecutionStateRoots` Is Not Namespaced by `origin_domain` |

## Cryptographic Proof-of-Audit Verification

Every public `findings/BBH-2026-*-0005xx/REPORT.md` matches byte-for-byte the `plaintext_sha256` commitment sealed on `2026-12-23` inside its companion `REPORT.enc.json` (master key fingerprint `SHA-256`: `d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764`), proving that all 15 technical write-ups existed in their exact published form prior to upstream review and closure.
