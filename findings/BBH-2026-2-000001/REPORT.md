# [BBH-2026-2-000001] `proxi`: Post-Confirmation `DustChange` Silently Diverts Change or Overpays Fees, Plus `uint64` Underflow in Max-Balance Mode

> **Defensive Security Notice**: Based strictly on static source-code analysis and offline verification against `lunfardo314/proxima` at commit `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`).

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000001` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L1` (Wallet / Transaction Construction) |
| **Mainnet Reachable (Remote)** | No (local `proxi` CLI wallet user flow) |
| **Disclosure Mode** | `public_issue` |

## Economic Risk Triage

- **Economic Value Tier**: `Medium-Indirect`
- **Economic Category**: Local wallet unintended transfer / fee overpayment
- **Trigger Threshold**: Any local `proxi` wallet operation where leftover change falls below the `sigLock` minimum storage deposit (~9 PROX), or `mkchain`/`seq init_genesis` in max-balance mode when `totalInputs < feeAmount`.
- **Estimated Exposure**: Up to ~8.999999 PROX silently diverted to a third-party `--target` or overpaid to a sequencer as an irreversible tag-along fee per transaction.
- **Recommended Remediation Phase**: `Wallet-CLI-Patch`

## Affected Code

- [`proxi/glb/amounts.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/glb/amounts.go#L21-L35)
- [`proxi/node_cmd/mkchain.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/mkchain.go#L50-L72) & [`L149-L150`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/mkchain.go#L149-L150)
- [`proxi/node_cmd/seq_cmd/init_seq.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/seq_cmd/init_seq.go#L201-L224)
- [`proxi/node_cmd/send.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/send.go#L248-L258) & [`L361`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/send.go#L361)
- [`proxi/node_cmd/fund.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/fund.go#L95-L97) & [`L152`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/fund.go#L152)
- [`proxi/node_cmd/foundry/create.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/foundry/create.go#L208-L211) & [`L241`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/foundry/create.go#L241)
- [`proxi/node_cmd/delegate/topup.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/topup.go#L158-L187) & [`proxi/node_cmd/delegate/amount.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/amount.go#L52-L54) & [`L71-L118`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/proxi/node_cmd/delegate/amount.go#L71-L118)

## Root Cause

Commit `a5ef8c4` introduced `glb.DustChange` to absorb change below the `sigLock` minimum storage deposit into an existing produced output. However, across multiple `proxi` commands, `DustChange` runs **after** interactive confirmation and pre-flight validation, alongside two integer-validation bugs in the same flows:

1. **Post-confirmation silent transfer to a third-party `--target` (`mkchain.go`, `seq_cmd/init_seq.go`)**:
   - Both commands accept `--target <other_account>`, display the requested `onChainAmount`, and prompt `YesNoPrompt("proceed?:", ...)` **before** selecting inputs or calling `glb.DustChange`.
   - After confirmation, `onChainAmount += glb.DustChange(...)` unconditionally adds up to ~8.999999 PROX of the sender's change into `onChainAmount`, silently transferring it to the third-party `target` controller.
2. **Post-confirmation silent fee overpayment bypassing `tag_along.max_fee` (`send.go`, `fund.go`, `foundry/create.go`)**:
   - `YesNoPrompt` asks the user to confirm a small fee (e.g., `0.0005 PROX`), after which `tagAlongFee += glb.DustChange(...)` silently adds up to ~8.999999 PROX to the irreversible tag-along fee.
   - This bypasses the `tag_along.max_fee` safety ceiling (`proxi/glb/tagalong.go:43`) and happens even when the wallet holds additional UTXOs that `ForAmount: needed` stopped short of picking (which would have made the change output meet the storage deposit).
3. **Invalidating `max_frozen` and delegation estimates (`delegate/topup.go`, `delegate/amount.go`, `delegate/chain.go`)**:
   - `HasRoomFor(amount)` / `assertRoomFor` and `estimateDelegation` execute **before** `DustChange` increases `amount`, allowing a top-up or delegation near a sequencer's `max_frozen` bound to exceed the cap and be rejected by the sequencer.
4. **`uint64` underflow in max-balance mode & negative CLI cast (`mkchain.go:67-71`, `init_seq.go:208-211`, `delegate/amount.go:52-54`)**:
   - When `onChainAmount == 0` ("max balance") and `totalInputs < feeAmount`:
     ```go
     if onChainAmount == 0 {
         onChainAmount = totalInputs - feeAmount // wraps to ~2^64
     }
     glb.Assertf(totalInputs >= onChainAmount+feeAmount, ...) // wraps back to totalInputs >= totalInputs -> true!
     ```
     The modular wraparound causes `onChainAmount + feeAmount == totalInputs`, completely bypassing the balance assertion.
   - In `delegate/amount.go:52-54`, `strconv.Atoi(args[0])` accepts negative numbers and casts them directly to `uint64(amountInt)`.

## Defensive Remediation

1. During coin selection, when `0 < picked - needed < sigLockStorageDeposit` and additional transferable UTXOs exist, pull one extra UTXO so normal change meets the storage deposit.
2. Perform input selection and `DustChange` **before** `YesNoPrompt`, `assertRoomFor` / `HasRoomFor`, and `estimateDelegation`, so the user confirms the exact final amounts and fees.
3. Enforce `tag_along.max_fee` on any fee increase (requiring explicit confirmation or refusing when exceeded), and never divert sender dust change into `onChainAmount` when `target != walletData.Account`.
4. Guard `glb.Assertf(totalInputs > feeAmount, ...)` before subtracting `feeAmount` in `mkchain.go` and `init_seq.go`, and replace `strconv.Atoi` with `strconv.ParseUint(args[0], 10, 64)` in `delegate/amount.go`.
