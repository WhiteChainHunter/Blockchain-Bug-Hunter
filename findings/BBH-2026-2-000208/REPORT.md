# [BBH-2026-2-000208] chain: missing BIP30/BIP34 duplicate coinbase TXID protection allows UTXO overwrite and permanent coin destruction across reorgs

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000208` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L4` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L3780-L3845) — `validate_and_apply_transactions` inserting coinbase outputs into `self.utxos` without BIP30 uniqueness or BIP34 height check
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L1324-L1329) — `disconnect_tip_block` deleting `undo.created` outpoints without restoring overwritten prior UTXOs

## Root Cause & Invariant Violation

Consensus neither enforces BIP34 (serialized block height in coinbase `script_sig`) nor BIP30 (rejecting transactions whose created `(txid, vout)` already exists in `self.utxos`). At `src/chain.rs:3816`, `self.utxos.insert(op, entry)` silently overwrites any pre-existing unspent UTXO without recording the overwritten entry in `undo`.

## Impact

If two blocks generate the same coinbase txid (possible under constant 50 IRM single-payee rewards whenever a miner/pool reuses coinbase `script_sig` and receipt commitment), the second coinbase overwrites and destroys the first unspent UTXO; disconnecting the second block during a reorg removes the outpoint entirely, erasing both outputs and desynchronizing `self.issued`.

## Offline Verification

Verified directly in `src/chain.rs:3780-3845, 1324-1329`.

## Defensive Remediation

Enforce BIP30 (reject any transaction creating an outpoint already present in `self.utxos`) and schedule BIP34 activation requiring the serialized block height at the start of coinbase `script_sig`.
