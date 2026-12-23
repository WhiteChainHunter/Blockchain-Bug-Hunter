# [BBH-2026-3-000177] warthog-core: Reader pointer-addition UB bounds check and CLI parse_port / IPv4::parse edge cases

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000177` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L4` |
| **Mainnet Reachable** | No (non-default / local / dormant) |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/shared/src/general/reader.hpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/shared/src/general/reader.hpp#L34-L41, L138-L144) — `pos + bytes > end` forming out-of-bounds pointer before check
- [`src/node/general/tcp_util.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/general/tcp_util.cpp#L10-L31, L66-L98) — `parse_port` loop bound & `IPv4::parse("1.2.3.")` reading uninitialized `tmp[3]`

## Root Cause & Invariant Violation

`Reader::read`/`skip` computes `pos + bytes` before comparing against `end` (UB if out-of-range); `parse_port` allows `"99999"` to truncate mod 65536 and `""` as `0`; `IPv4::parse` omits checking `saw_digit` at loop exit.

## Impact

Compiler UB risk in `Reader` and silent misparsing of malformed CLI configs.

## Offline Verification

Verified in `reader.hpp:34-41, 138-144` and `tcp_util.cpp:10-31, 66-98`.

## Defensive Remediation

Check `if (bytes > remaining()) throw Error(EMSGINTEGRITY);` in `Reader`; validate `!s.empty() && port <= 65535` in `parse_port` and `if (!saw_digit || index != 3) return {};` in `IPv4::parse`.
