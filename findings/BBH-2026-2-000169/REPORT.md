# [BBH-2026-2-000169] warthog-core: inverted tmax > tnew comparison in TimestampValidator::append permanently disables the anti-time-drop consensus rule

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000169` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L1` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/node/block/header/timestamprule.hpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/block/header/timestamprule.hpp#L14, L24-L25, L41-L48) — `if (tmax > tnew) tmax = tnew;` with `tmax` initialized to `0`

## Root Cause & Invariant Violation

`tmax` is initialized to `0`, and `append()` writes `if (tmax > tnew) tmax = tnew;`. Since all valid timestamps have `tnew > 0`, `0 > tnew` is always false and `tmax` remains `0` forever, disabling `tnew + TOLERANCEMINUTES * 60 < tmax`.

## Impact

Timestamps can jump forward +10m and drop backward arbitrarily on the next block (bounded only by median-of-50 and `latestRetargetTime`).

## Offline Verification

Verified in `src/node/block/header/timestamprule.hpp:14-48`.

## Defensive Remediation

If re-enabling via scheduled hardfork, compute `tmax` strictly over the 50-block window (so `initialize()` and `append()` stay consensus-consistent); otherwise remove the dead `tmax` check cleanly.
