# [BBH-2026-1-000198] chain / p2p: add_header skips PoW and difficulty validation for AuxPoW headers while crediting full declared header.bits work (up to 2^255 per header), hijacking best_header_hash and exhausting memory

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000198` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L3054-L3120) — `ChainState::add_header` skipping PoW and expected `bits` checks whenever `is_auxpow` is set
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L1026-L1049, L3123-L3183) — `demonstrated_work_target` and `best_header_hash` crediting unverified declared `header.target()`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L664-L678) — `prune_header_cache` never evicting unbacked headers at `height >= tip`

## Root Cause & Invariant Violation

In `ChainState::add_header` (`src/chain.rs:3075-3110`), any header at height `>= 24_800` with `AUXPOW_VERSION_BIT` (`0x100`) bypasses both PoW verification and expected LWMA/frozen target validation, yet `demonstrated_work_target` (`1036-1038`) credits `work_for_target(header.target())` verbatim (up to `2^255` for `bits = 0x01000001`). `self.headers` has no global size cap, and `prune_header_cache` only prunes headers below `tip - window`.

## Impact

Any unauthenticated P2P peer can permanently hijack `best_header_hash()` (and `best_block_first_candidate()`), stall locator recovery, trigger repeated genesis `GetHeaders` storms, and leak unbounded RAM under the global `ChainState` mutex by feeding synthetic 80-byte AuxPoW headers.

## Offline Verification

Verified directly in `src/chain.rs:664-678, 1026-1049, 3054-3183`.

## Defensive Remediation

Enforce expected `header.bits` validation for AuxPoW headers in `add_header`, withhold work credit / tip advancement for unverified AuxPoW headers until their AuxPoW proof/block is delivered, and cap/evict unbacked header-only branches globally and per peer.
