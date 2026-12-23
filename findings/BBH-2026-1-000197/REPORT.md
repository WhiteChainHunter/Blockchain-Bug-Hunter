# [BBH-2026-1-000197] chain: validate_and_apply_transactions mutates live BTC/LTC SPV relay maps before block validation completes without rollback on error, enabling targeted node splits

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000197` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L4, L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L3626-L3669, L3713-L3765) — `validate_and_apply_transactions` mutating `self.btc_*` / `self.ltc_*` in-place before later tx/coinbase checks
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L3977-L3986) — `rebuild_to_tip` cloning pre-existing `btc_*`, `ltc_*`, and `claimed_*` maps instead of replaying from empty state

## Root Cause & Invariant Violation

Inside `validate_and_apply_transactions`, `apply_btc_header_batch` and `apply_ltc_header_batch` mutate `self.btc_headers`, `self.btc_heights`, `self.btc_tip`, `self.btc_tip_height` (and `ltc_*`) directly on `&mut self` before subsequent transactions and coinbase/subsidy checks complete. When a later check returns `Err`, `connect_block` rejects the block without invoking `undo_btc_relay_update`/`undo_ltc_relay_update`. Furthermore, `rebuild_to_tip` (`src/chain.rs:3977-3986`) clones existing SPV and claimed-outpoint maps rather than rebuilding cleanly from genesis.

## Impact

Sending a victim node an invalid block whose first tx relays real new BTC/LTC headers followed by a failing second tx poisons the victim's live SPV maps. When the next honest mainnet block relays those same BTC/LTC headers, the victim rejects the honest block with `duplicate header` and forks off mainnet.

## Offline Verification

Verified directly in `src/chain.rs:3626-3765, 3977-3986`.

## Defensive Remediation

Stage SPV relay updates against an overlay or rollback all applied `BtcRelayUpdate`/`LtcRelayUpdate` records whenever `validate_and_apply_transactions` returns `Err`; initialize `btc_*`, `ltc_*`, and `claimed_*` empty in `rebuild_to_tip`.
