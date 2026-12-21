### Summary

While reviewing `api` and `proxi` at `v1.9.6` (`a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945`), we found a `uint16` underflow when a sequencer publishes `profit_cut > 1000` in its JSON sequencer data:

- **Reference ID**: `BBH-2026-3-000003` (`S3` — Low)
- **Full Advisory & Test**: [Blockchain-Bug-Hunter / `BBH-2026-3-000003`](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter/blob/main/findings/BBH-2026-3-000003/REPORT.md)

### Root Cause

- [`sequencer/seqdata/seqdata.go#L248-L250`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/seqdata/seqdata.go#L248-L250): `InflationProfitMarginPromille()` returns raw `sd.ProfitPromille` without clamping to `1000`.
- [`api/sequencer_rating.go#L44-L53`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/sequencer_rating.go#L44-L53): `c.ShareLeft -= sd.InflationProfitMarginPromille()` starts at `uint16(1000)` and underflows to `65535` when `profit_cut == 1001` (or `1001..65535`).
- [`proxi/node_cmd/delegate/check_advance.go#L52`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/check_advance.go#L52) and [`#L117`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/check_advance.go#L117): `seqTolerance := uint16(1000) - profitMarginPml` underflows to `65535`, bypassing `seqTolerance < requiredCut` and computing a ~65.5× inflated advance estimate.

Random draws (`DelegationCandidates`) remain unaffected because they filter `c.ShareLeft < 1000`, but pinned-target flows (`delegate/topup.go:160`, `delegate/amount.go:223`, `mine/mine_payout.go:169`, `consolidator/delegate.go:517,765,882`) treat `ShareLeft == 65535` as valid.

### Isolated Offline Reproduction

```go
// In package api:
sd := seqdata.New().SetName("badcut")
sd.ProfitPromille = 1001
// ... build sequencer output carrying sd at SeqMilestoneDataFixedIndex ...
cand := SequencerCandidate(chainID, owid, cc)
// Observed: cand.ShareLeft == 65535 (expected 0)

// In package delegate:
adv := calcAdvanceEstimate(1_000_000, 1001, false, 900)
// Observed: adv == 65_535_000 (expected 0)
```

### Suggested Fix

- Clamp `InflationProfitMarginPromille()` to `min(sd.ProfitPromille, 1000)` in `sequencer/seqdata/seqdata.go`.
- Use saturating subtraction (`if p >= 1000 { ShareLeft = 0 }`) in `api/sequencer_rating.go` and `proxi/node_cmd/delegate/check_advance.go`.
- Optionally validate `profit_cut <= 1000` in `proxi node seq set-params --json`.

---
*Submitted constructively by [WhiteChainHunter / Blockchain-Bug-Hunter](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter).*
