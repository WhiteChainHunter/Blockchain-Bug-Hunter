# [BBH-2026-1-000180] src/chain.rs & src/p2p.rs: uncached LowWorkSideBranch runs full RandomX PoW & 256 MB cache rebuilds under global locks with zero ban score

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `scruple-money/scruple` (`v0.1.0`, commit `10c44fbd9c`). Reported via a constructive upstream GitHub Issue (`private-vulnerability-reporting: false` on upstream repository). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000180` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [scruple-money/scruple](https://github.com/scruple-money/scruple) |
| **Pinned Commit** | `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`) |
| **Audit Layer(s)** | `L1, L3, L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/chain.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/chain.rs#L3488-L3636) — `ChainState::add_block` running `validate_header_against_parent` (RandomX PoW) & Merkle root before `LowWorkSideBranch` gate
- [`src/p2p.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/p2p.rs#L2572-L2582, L4950-L4997) — `add_block_raw` holding global `p2p_pow` + `chain` locks & ignoring `LowWorkSideBranch` with 0 penalty

## Root Cause & Invariant Violation

`NodeContext::add_block_raw` holds both global `self.p2p_pow` and `self.chain` mutexes across `ChainState::add_block`. For an unsolicited `MSG_BLOCK` on a low-work side branch (`fork_depth > 6`), `add_block` executes full RandomX PoW (2-slot 256 MB cache) and Merkle root before hitting `LowWorkSideBranch` at L3634, discards the header without caching PoW, and `p2p.rs:4994-4997` ignores the error with zero misbehavior score.

## Impact

Rotating 3 early-epoch low-work blocks across 3 RandomX epochs thrashes the 2-slot 256 MB cache on every frame under global locks, starving RPC, mempool, sync, and mining indefinitely with zero ban score.

## Offline Verification

Verified directly in `src/chain.rs:3488-3636` and `src/p2p.rs:2572-2582, 4950-4997`.

## Defensive Remediation

Evaluate cheap `expected_bits`, `cum_work`, and the `LowWorkSideBranch` gate in `ChainState::add_block` strictly before calling `validate_header_against_parent` (RandomX) and `compute_merkle_root`, and run RandomX outside `self.chain` using `VerifiedPowCache`.
