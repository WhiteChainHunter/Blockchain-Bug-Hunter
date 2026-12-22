# [BBH-2026-2-000080] noid_chain: equal-work smaller-hash tie-break enables zero-proving-cost block stealing and selfish reorg attacks

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000080` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L1, L3` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_chain/src/consensus/params.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/consensus/params.rs#L25-L35) — `MAINNET_PROOF_HASH_ACTIVATION_HEIGHT = None`
- [`noid_chain/src/consensus/fork_choice.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/consensus/fork_choice.rs#L58-L70) — `candidate_supersedes_tip` using `choose_chain_by_work` smaller-hash tie-break

## Root Cause & Invariant Violation

Because `PROOF_HASH_ACTIVATION_HEIGHT` is `None` on mainnet, `candidate_supersedes_tip` resolves equal-work ties in favor of the lexicographically smaller `block_id` rather than keeping the first-seen incumbent. Since `HistoryStep` proving is nonce-free and expensive relative to cheap Poseidon2b PoW hashing, continuing to grind nonces on an already-proven height-`H` template against a high-hash peer block is strictly more profitable than discarding the proof and proving `H + 1`.

## Impact

Incentivizes equal-work block stealing and increases mainnet orphan/reorg rates.

## Offline Verification

Verified directly at `noid_chain/src/consensus/fork_choice.rs:58-70` and `params.rs:25-35`.

## Defensive Remediation

Activate first-seen incumbent retention (`work_gt(candidate_work, tip_work)`) on mainnet.
