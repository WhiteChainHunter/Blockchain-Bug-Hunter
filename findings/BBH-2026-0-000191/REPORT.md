# [BBH-2026-0-000191] chain: disconnect_tip_block unconditionally decrements self.finalized_height, enabling iterative reorg and double-spending of already-finalized mainnet blocks

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92) (superseding prior private advisory `GHSA-jf96-hr8h-5968`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000191` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L3` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92)) |

## Affected Code

- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L1243-L1259) — `ChainState::connect_block` setting `self.finalized_height = expected_height - 1`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L1341-L1347) — `ChainState::disconnect_tip_block` unconditionally clamping `self.finalized_height = self.finalized_height.min(new_tip_height.saturating_sub(1))`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L2928-L2960) — `ChainState::reorg_to_tip` allowing tip replacement when `ancestor_height == self.finalized_height`

## Root Cause & Invariant Violation

When block `H` finalizes its parent `H-1`, `connect_block` sets `self.finalized_height = H - 1`. Because `reorg_to_tip` (`src/chain.rs:2942`) rejects only `self.finalized_height > ancestor_height`, replacing unfinalized tip `H` with a competing sibling `H'` whose parent is `H-1` (`ancestor_height == H-1`) is permitted. However, `disconnect_tip_block()` (`src/chain.rs:1343-1347`) unconditionally lowers `self.finalized_height = self.finalized_height.min(new_tip_height.saturating_sub(1))` from `H-1` down to `H-2`. When non-finalizing `H'` connects, `finalized_height` stays at `H-2` — un-finalizing block `H-1`.

## Impact

An attacker can inductively erode `self.finalized_height` by 1 block per step (replacing tip `H` with `H'`, then disconnecting the newly un-finalized `H-1` with a 2-block branch `(H-1)', H''`, and repeating), rolling back arbitrarily deep finalized history and double-spending finalized transactions while also bypassing `max_reorg_depth` (each step has depth 1..2).

## Offline Verification

Verified directly in `src/chain.rs:1243-1259, 1341-1347, 2928-2960`.

## Defensive Remediation

Make finality checkpoints monotonic and irrevocable: once a block hash at height `F` receives a valid genuine finality quorum, pin `self.finalized_checkpoint = Some((F, hash_F))`, never decrement `self.finalized_height` inside `disconnect_tip_block`, and reject any reorg that would disconnect height `<= F`.
