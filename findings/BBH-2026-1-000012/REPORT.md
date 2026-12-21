# [BBH-2026-1-000012] `api`: `uint32` Wraparound Infinite Loop in `dag_explorer/slot` and `checkSourceShape` Comment/Batch Bypasses in `/api/v1/eval`

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only root-cause analysis, isolated unit-level regression tests, and remediation guidance.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000012` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L5` (Public HTTP API Bounds & Parser Safety) |
| **Network Scope** | Pre-launch test network (public HTTP API endpoints) |

## Affected Code

- [`api/dag_explorer/dag_explorer.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/dag_explorer/dag_explorer.go#L282-L323) (`serveSlot`)
- [`api/server/server.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/server/server.go#L366-L458) (`checkSourceShape`, `eval`)
- [`api/server/txapi.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/server/txapi.go#L54) (`compileScript`)

## Root Cause

1. **`uint32` wraparound infinite loop in `GET /api/v1/dag_explorer/slot` (`dag_explorer.go:312`)**:
   ```go
   for s := firstSlot; s <= slot && !l.truncated; s++ {
   ```
   When `slot == math.MaxUint32` (`4294967295`), `s++` wraps from `4294967295` to `0`, keeping `s <= slot` true indefinitely. Without a `r.Context().Err()` check, any node whose TxStore holds fewer than `maxDagVizVertices` (`20,000`) transactions spins a CPU core indefinitely per request.
2. **`checkSourceShape` nesting-depth bypass via `//` comments (`server.go:366-382`)**:
   - `case ')': depth--` neither rejects unmatched `)` nor ignores `//` line comments. Prefixing `// ` + `N` closing parentheses drives `depth` negative before EasyFL's preprocessor strips comments, bypassing `maxSourceNesting = 64` (also affects `/txapi/v1/compile_script`).
3. **Unbounded batch count & response amplification in `POST /api/v1/eval` (`server.go:417-457`)**:
   - `totalSource` sums `len(src)` without capping `len(req.Sources)` (allowing huge arrays of `""`), and does not cap cumulative output bytes across the batch (`repeat(repeat(0xaa,255),255)` expands 28 source bytes to 65 KB output per entry).

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) and [`verification/repro_test.go`](./verification/repro_test.go) confirming `checkSourceShape` passes actual nesting depth `264 > 64`.

## Defensive Remediation

- In `serveSlot`: iterate using `uint64`, reject `slot > currentSlot + slack`, and check `r.Context().Err() != nil` inside the loop.
- In `checkSourceShape`: skip `//` line comments, fail immediately on `depth == 0` when seeing `)`, and cap `len(req.Sources)` plus cumulative response bytes and concurrency in `eval`.
