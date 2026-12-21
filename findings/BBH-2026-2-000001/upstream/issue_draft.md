### Summary

While reviewing `lunfardo314/proxima` at `v1.9.6` (`a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945`), we noticed several edge cases in `proxi` introduced by `glb.DustChange` (`a5ef8c4`) along with two integer-guard bugs in the same commands:

- **Reference ID**: `BBH-2026-2-000001` (`S2` — Medium, local CLI wallet)
- **Full Advisory**: [Blockchain-Bug-Hunter / `BBH-2026-2-000001`](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter/blob/main/findings/BBH-2026-2-000001/REPORT.md)

### Issues Identified

1. **Silent transfer of dust change to a third-party `--target` after `YesNoPrompt`**
   - [`proxi/node_cmd/mkchain.go#L57-L150`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/mkchain.go#L57-L150)
   - [`proxi/node_cmd/seq_cmd/init_seq.go#L201-L223`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/seq_cmd/init_seq.go#L201-L223)
   - Both commands confirm `onChainAmount` with `YesNoPrompt` first, then unconditionally add `glb.DustChange(...)` (up to ~9 PROX) to `onChainAmount` even when `--target` is a different account than the sender's wallet.

2. **Post-confirmation silent fee increase bypassing `tag_along.max_fee`**
   - [`proxi/node_cmd/send.go#L248-L361`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/send.go#L248-L361)
   - [`proxi/node_cmd/fund.go#L95-L152`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/fund.go#L95-L152)
   - [`proxi/node_cmd/foundry/create.go#L208-L241`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/foundry/create.go#L208-L241)
   - `YesNoPrompt` confirms the small tag-along fee, and `DustChange` then adds up to ~9 PROX to the irreversible tag-along fee without re-checking `tag_along.max_fee` (`proxi/glb/tagalong.go:43`). This can also trigger even when the wallet holds another UTXO that `ForAmount: needed` stopped short of selecting.

3. **`DustChange` runs after `max_frozen` / `estimateDelegation` checks**
   - [`proxi/node_cmd/delegate/topup.go#L158-L187`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/topup.go#L158-L187)
   - [`proxi/node_cmd/delegate/amount.go#L71-L118`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/amount.go#L71-L118)
   - Adding dust change after `HasRoomFor(amount)` / `assertRoomFor` can push a delegation or top-up over a sequencer's `max_frozen` cap.

4. **`uint64` wraparound in max-balance mode & unchecked negative cast**
   - [`proxi/node_cmd/mkchain.go#L67-L71`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/mkchain.go#L67-L71) and [`proxi/node_cmd/seq_cmd/init_seq.go#L208-L211`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/seq_cmd/init_seq.go#L208-L211):
     When `onChainAmount == 0` and `totalInputs < feeAmount`, `onChainAmount = totalInputs - feeAmount` underflows `uint64`, and `onChainAmount + feeAmount` on the next line wraps back to `totalInputs`, bypassing `Assertf(totalInputs >= onChainAmount+feeAmount, ...)`.
   - [`proxi/node_cmd/delegate/amount.go#L52-L54`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/amount.go#L52-L54): uses `strconv.Atoi` followed by `uint64(amountInt)` instead of `strconv.ParseUint(..., 10, 64)`.

### Suggested Fix

- If coin selection leaves `0 < change < minStorageDeposit` and extra transferable UTXOs are available, include one additional UTXO before absorbing change.
- Compute `DustChange` **before** `YesNoPrompt`, `HasRoomFor`/`assertRoomFor`, and `estimateDelegation`, enforce `tag_along.max_fee`, and avoid adding change to `onChainAmount` when `target != walletData.Account`.
- Assert `totalInputs > feeAmount` before computing `totalInputs - feeAmount`, and use `strconv.ParseUint` in `delegate/amount.go`.

---
*Submitted constructively by [WhiteChainHunter / Blockchain-Bug-Hunter](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter).*
