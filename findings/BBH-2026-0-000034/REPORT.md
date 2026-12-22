# [BBH-2026-0-000034] z0-mining: non-conservative stretched-knee ASERT difficulty ratchet collapses target to easiest_target

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000034` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L1, L3` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-mining/src/work.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/work.rs#L211-L217) — `WorkParams::stretched`
- [`crates/z0-mining/src/work.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/work.rs#L294-L310) — `FamilyState::exponent`, `FamilyState::after_block`
- [`crates/z0-mining/src/work.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/work.rs#L356-L365) — `states_after_block`

## Root Cause & Invariant Violation

Each PoW family maintains a three-variable stretched-knee ASERT state `(lag, anchor, offset)` in `FamilyState::after_block`. Within `knee = 600 s` of `anchor`, the exponent changes at 1x speed (10-minute half-life); beyond `knee`, excess lag is multiplied by `FAST_FACTOR = 10` (1-minute half-life). On every block, `anchor` moves toward `lag` by `elapsed.clamp(0, anchor_time) / anchor_time` (`anchor_time = 3600 s`), and `offset` absorbs the continuity delta: `offset = old_exponent(lag) - new_anchor - stretched(lag - new_anchor)`.

Because `stretched()` is nonlinear while `anchor` slides asymmetrically with `elapsed`, the `(lag, anchor, offset)` state machine is **path-dependent (non-conservative, non-zero curl)**:
1. **Pause step (> knee)**: Waiting `1200 s` (or up to `3600 s`, where `lag` clamps silence at `kept_silence = 1200 s` while `anchor` uses the unclamped `elapsed` up to `3600 s`) pushes `lag - anchor` past `+600 s`, applying the 10x easing slope; `anchor` then takes a large step toward `lag`, permanently baking the 10x easing into `offset`.
2. **Recovery steps (inside knee)**: Mining ~92-111 consecutive blocks at `78-80 s` each returns `lag` smoothly to `0` while keeping `|lag - anchor| <= 600 s` (1x slope) throughout, avoiding any `-10x` hardening penalty.

Even though the net average block spacing over the full cycle equals the exact mainnet target (`90.00 s/block`) with zero timestamp manipulation, `offset` increases monotonically every cycle. Under `1 x 1200 s + 111 x 80 s`, difficulty drops **107.6x in 1 cycle (2.8 h)** and **3.20 x 10^7x in 10 cycles (28 h)**; wider pause/recovery cycles drive the target all the way to `easiest_target = 2^255` (>10^15x easier) within ~24 hours.

## Impact

Any miner or pool controlling a single PoW family (or even benign intermittent hashrate cycling) can collapse that family's difficulty toward `easiest_target`, enabling near-zero-hashrate harvesting of that family's block rewards at the protocol minimum spacing (`45 s`) and distorting chain emission cadence. While short-term fork-choice takeover is partially dampened by `next_reference` (`REFERENCE_SHIFT = 8`) and `CROWDED_DIVISOR = 4`, sustained ratcheting progressively drags `reference` down as well.

## Offline Verification

Verified offline via isolated Rust unit test (`cargo test -p z0-mining`) invoking `WorkParams`, `FamilyState::after_block`, `expected_target`, and `work` directly under mainnet parameters (`half_life = 600`, `block_spacing = 30`, `spacing = 90`, `kept_silence = 1200`, `knee = 600`, `anchor_time = 3600`): over 10 cycles (`1,120` blocks, `28.00 h`, exact `90.00 s/block` average), `lag` returns to `0` while `offset` ratchets to `+14,958`, dropping work by `33,554,431x` (hitting `easiest_target = 2^255` from `2^230`).

## Defensive Remediation

1. Replace the path-dependent `(lag, anchor, offset)` knee accumulator with a stateless, conservative ASERT rule computed strictly from net elapsed time and block count relative to a fixed anchor `(anchor_height, anchor_time, anchor_target)`.
2. If a faster response regime is desired, apply any nonlinear transform strictly as a pure function of total net lag `f(total_lag)` without mutating a cumulative `offset` state variable, guaranteeing zero curl over closed cycles.
3. Ensure `anchor` never uses unclamped `elapsed` when `lag` clamps `elapsed` to `kept_silence`.
