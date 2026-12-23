# [BBH-2026-1-000181] src/chain.rs & src/p2p.rs: unpenalized off-lock SQIsign verification CPU DoS amplification via two distinct replay vectors (MSG_TX_BUMP & non-standard multisig pubkey)

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `scruple-money/scruple` (`v0.1.0`, commit `10c44fbd9c`). Reported via a constructive upstream GitHub Issue (`private-vulnerability-reporting: false` on upstream repository). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000181` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [scruple-money/scruple](https://github.com/scruple-money/scruple) |
| **Pinned Commit** | `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`) |
| **Audit Layer(s)** | `L2, L5, L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/chain.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/chain.rs#L2782-L2849, L3272-L3291) — `preflight_rbf_bump` omitting `rbf_superseded`/existing-`dsproofs` short-circuit when `missing_or_bad_shrink`
- [`src/chain.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/chain.rs#L2428-L2447, L2562-L2582) — `verify_preverified_tx` running `verify_tx_sigs` before `check_mempool_multisig_pubkeys`
- [`src/p2p.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/p2p.rs#L5128-L5292, L5474-L5495) — `is_malicious_tx_error` returning `false` (0 ban score) for both rejection paths

## Root Cause & Invariant Violation

Vector A: Unlike `preflight_mempool_tx`, `preflight_rbf_bump` omits the `rbf_superseded`/existing-`dsproofs` guard when `missing_or_bad_shrink` is true, so every replay re-runs full SQIsign verification on all spend inputs before failing with 0 ban score. Vector B: `verify_preverified_tx` verifies all `M` SQIsign signatures before `check_mempool_multisig_pubkeys` rejects a non-supersingular non-signing cosigner pubkey as `"non-standard tx:"` (0 ban score, uncached).

## Impact

A peer controlling a single confirmed UTXO can replay up to 100 KB packed-SQIsign transactions continuously at ~102/s per IP without accruing any ban score, saturating all node CPU cores.

## Offline Verification

Verified directly in `src/chain.rs:2428-2447, 2562-2582, 2782-2849` and `src/p2p.rs:5128-5292, 5474-5495`.

## Defensive Remediation

Mirror `preflight_mempool_tx`'s `rbf_superseded`/`dsproofs` short-circuit in `preflight_rbf_bump`; run `check_mempool_multisig_pubkeys` before `verify_tx_sigs` and keep a bounded LRU cache of rejected non-standard `wtxid`s cleared on tip change.
