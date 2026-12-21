# [BBH-2026-3-000003] `api` & `proxi`: Unclamped `profit_cut > 1000` Underflows `uint16` `ShareLeft` and `seqTolerance` to `65535`

> **Defensive Security Notice**: Verified offline with isolated Go unit tests against `lunfardo314/proxima` at commit `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`).

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000003` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L1` (Sequencer Metadata & Wallet Estimation) |
| **Mainnet Reachable (Remote)** | No consensus impact (affects rating/estimation/pinned-target clients when a sequencer publishes `profit_cut > 1000`) |
| **Disclosure Mode** | `public_issue` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Integer underflow in sequencer rating and delegation estimation
- **Trigger Threshold**: Any sequencer publishing `"profit_cut": 1001..65535` in its unconstrained JSON `seqdata`.
- **Estimated Exposure**: Distorted advance estimation (~65.5× projected inflation) and bypassed `AdvanceShare <= target.ShareLeft` guards on pinned-target delegation/top-up/consolidator flows. Random draw selection (`DelegationCandidates`) is shielded because it checks `c.ShareLeft < 1000`.
- **Recommended Remediation Phase**: `Local-Patch`

## Affected Code

- [`sequencer/seqdata/seqdata.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/seqdata/seqdata.go#L248-L250) (`InflationProfitMarginPromille`)
- [`api/sequencer_rating.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/sequencer_rating.go#L44-L53) (`SequencerCandidate`)
- [`proxi/node_cmd/delegate/check_advance.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/check_advance.go#L52) & [`L117`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/check_advance.go#L117) (`estimateDelegation`, `calcAdvanceEstimate`)

## Root Cause

`SequencerData` JSON is unconstrained on-chain and `InflationProfitMarginPromille()` returns raw `sd.ProfitPromille` (`uint16`) without clamping to `1000` (even though `MinimumInflationProfitMargin` elsewhere in `seqdata.go:262` already handles `p > 1000`).

When `ProfitPromille > 1000` (e.g., `1001`):
1. `api.SequencerCandidate` computes `c.ShareLeft -= sd.InflationProfitMarginPromille()` from `1000`, underflowing `uint16` to `65535`.
2. `estimateDelegation` and `calcAdvanceEstimate` compute `seqTolerance := uint16(1000) - profitMarginPml`, underflowing to `65535`, so `seqTolerance < requiredCut` is bypassed and non-greedy advance estimates inflate by `65535 / 1000 ≈ 65.5×`.
3. Downstream pinned-target checks (`delegate/topup.go:160`, `delegate/amount.go:223`, `mine/mine_payout.go:169`, `consolidator/delegate.go:517,765,882`) accept `ShareLeft == 65535` as satisfying any `requiredCut`.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) and [`verification/repro_test.go`](./verification/repro_test.go). Both `api.SequencerCandidate` (`ShareLeft == 65535`) and `calcAdvanceEstimate(1_000_000, 1001, false, 900)` (`65,535,000`) were confirmed via offline `go test`.

## Defensive Remediation

- Clamp `InflationProfitMarginPromille()` to `min(sd.ProfitPromille, 1000)` in `sequencer/seqdata/seqdata.go`.
- Guard `if p >= 1000 { ShareLeft = 0 }` / `if ti.ProfitMarginPml >= 1000 { seqTolerance = 0 }` in `api/sequencer_rating.go` and `proxi/node_cmd/delegate/check_advance.go`.
- Validate `profit_cut <= 1000` in `proxi node seq set-params --json`.
