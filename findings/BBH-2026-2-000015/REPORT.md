# [BBH-2026-2-000015] `peering`, `api` & `sequencer`: Per-Stream Rate Limiting, `TopUpDelegationRequest` Reserve Check, `/dashboard` & `/peers` Escaping, and Query/WS Bounds

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only root-cause analysis and remediation guidance.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000015` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L3`, `L5` (Transport Bounds, Sequencer Backlog Reserve, API/WS & UI Hardening) |
| **Network Scope** | Pre-launch test network |

## Affected Code

- [`peering/txbytes.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/peering/txbytes.go#L53-L92), [`peering/pull.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/peering/pull.go#L60-L98), [`peering/peers.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/peering/peers.go#L754-L760), [`util/queue/queue.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/util/queue/queue.go#L13-L111)
- [`sequencer/txbuilder_seq/req_topup.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/txbuilder_seq/req_topup.go#L130-L134) & [`sequencer/v3/task/proposer.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/v3/task/proposer.go#L228-L235)
- [`api/server/dashboard.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/server/dashboard.go#L5-L45) & [`L160`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/server/dashboard.go#L160), [`api/server/peers_dashboard.html`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/server/peers_dashboard.html#L141-L152)
- [`api/server/server.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/server/server.go#L818-L835), [`api/streaming/dag_vertex_server.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/streaming/dag_vertex_server.go#L195-L258), [`api/streaming/mining_tx_server.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/streaming/mining_tx_server.go#L414-L416)
- [`peering/connectivity_matrix.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/peering/connectivity_matrix.go#L68-L147), [`core/vertex/past_cone.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/vertex/past_cone.go#L1484-L1505)

## Root Cause

1. **Per-stream rate limiting & unbounded queues (`peering/txbytes.go:53`, `pull.go:60`, `peers.go:754`, `queue.go:13`)**: `gossipStreamHandler` and `pullStreamHandler` allocate `rate.NewLimiter` per stream rather than per peer, `admitStream` does not cap concurrent inbound streams per peer, and frames dispatch into unbounded `deque.Deque` queues.
2. **`TopUpDelegationRequest.Apply` missing balance reserve check (`req_topup.go:130-134`, `proposer.go:228`)**: Unlike `FreezeDelegation` (`txbuilder_seq.go:533-548`), `TopUpDelegationRequest.Apply` checks `chainOutAmounts[TokenBalance] >= advance` without reserving `max(MinimumStorageDeposit, constMinSequencerOriginBalanceProx)`. When the produced sequencer output fails `ValidateFullContext`, `blameInput` ignores non-`DelegateLockName` outputs, repeatedly retrying the top-up in the backlog.
3. **HTML escaping gaps in `/dashboard` and `/peers` (`dashboard.go:5,45,160`, `peers_dashboard.html:151`)**: `dashboard.go` uses `text/template` for `r.Host` and inserts `peer.multiAddresses` unescaped into `innerHTML`; `peers_dashboard.html:151` skips escaping for any multiaddr segment starting with `<span` (and `go-multiaddr` allows HTML characters inside `/dns/...` and `/dnsaddr/...`).
4. **Public HTTP/WS & connectivity matrix bounds**: Unbounded `max` / `max_depth` / `lrb_depth` query parameters on `/get_mainchain`, `/check_txid_in_lrb`, `/get_outputs`; uncached `/api/v1/monitor`; missing `SetReadLimit`, synchronous event-bus writes, and TTL goroutine leak in `dag_vertex_server.go`; missing per-IP cap in `mining_tx_server.go`; `len(nameSet) > 1000` returning `nil` and `uint64` RTT sum overflow in `connectivity_matrix.go`; single-hop `vid.InflationAmount()` subtraction in `AdjustedCoverageDeltaRaw` (`past_cone.go:1499`).

## Defensive Remediation

- Attach `rate.Limiter` to `*Peer`, cap concurrent streams per `(peer, protocol)`, and enforce hard capacity bounds on `util/queue.Queue`.
- Share `FreezeDelegation`'s reserve deduction inside `TopUpDelegationRequest.Apply`.
- Switch `/dashboard` to relative paths + `textContent`/escaped rendering, and track the wrapped host index explicitly in `peers_dashboard.html`.
- Cap `max`/`max_depth`/`lrb_depth`, add `SetReadLimit` + async writer + `done` channel in `dag_vertex_server.go`, add per-IP cap in `mining_tx_server.go`, validate RTT bounds in `connectivity_matrix.go`, and propagate cumulative outside delta inflation in `AdjustedCoverageDeltaRaw`.
