# [BBH-2026-2-000333] http/api (ScriptApiRoute): Unauthenticated wallet public key disclosure (myPubKey_0..99) via /script/p2sAddress & /script/p2shAddress and caller-supplied costLimit in /script/executeWithContext

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000333` (Local Audit Ref: `ERGO-16`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L9, L10` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Severity Calibration Note**: Calibrated to **S2 (Medium)** because exposure is limited to wallet public keys / P2PK addresses (`myPubKey_0..99`, privacy/de-anonymization) and RPC CPU DoS via caller-controlled `costLimit` — no private keys or direct funds theft.
- **Locations**: `src/main/scala/org/ergoplatform/http/api/ScriptApiRoute.scala:38-119` (`route`, `keysToEnv`, `p2sAddressR`, `p2shAddressR`, `executeWithContextR`)
- **Excerpt**:
  ```scala
  override val route: Route = pathPrefix("script") { // no withAuth
    toStrictEntity(10.seconds) {
      p2shAddressR ~ p2sAddressR ~ addressToTreeR ~ addressToBytesR ~ executeWithContextR
    }
  }
  private def keysToEnv(keys: Seq[ProveDlog]): Map[String, Any] =
    keys.zipWithIndex.map { case (pk, i) => s"myPubKey_$i" -> pk }.toMap

  private def p2sAddressR: Route = (path("p2sAddress") & post & entity(as[CompileRequest])) { compileRequest =>
    withWalletAndStateOp(r => (r.w.publicKeys(0, loadMaxKeys), r.s.stateContext.blockVersion)) { case (addrsF, bv) =>
      onSuccess(addrsF) { addrs =>
        ... compileSource(compileRequest.source, keysToEnv(addrs.map(_.pubkey)), treeVersion).map(Pay2SAddress.apply)
  ```
- **Root Cause**: `/wallet/addresses` is protected by `withAuth` (`WalletApiRoute.scala:42, 303-305`), but `ScriptApiRoute` omits `withAuth` while loading up to `loadMaxKeys = 100` wallet public keys from `r.w.publicKeys(0, 100)` (available even while the wallet is locked) and injecting them as `myPubKey_0`..`myPubKey_99` into `SigmaCompiler`. Compiling a trivial expression referencing `myPubKey_i` embeds the raw 33-byte compressed public key directly into the returned `Pay2SAddress` ErgoTree. In addition, `POST /script/executeWithContext` lacks `withAuth` and executes arbitrary ErgoScript with a caller-supplied `ErgoLikeContext.costLimit`.
- **Impact**: Any unauthenticated caller can enumerate up to 100 wallet public keys / P2PK addresses of a node even when API authentication is enabled and the wallet is locked, bypassing `/wallet/*` access controls and de-anonymizing node operators/miners.
- **Minimal Fix**: Require `withAuth` on `p2sAddressR`, `p2shAddressR`, and `executeWithContextR` (or pass `Map.empty` as `env` when unauthenticated), and clamp `ctx.costLimit` in `executeWithContextR` to `ergoSettings.nodeSettings.maxTransactionCost`.
