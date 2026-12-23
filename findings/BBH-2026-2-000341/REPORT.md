# [BBH-2026-2-000341] http/api (Auth/CORS): corsAllowedOrigin ignored (* + Allow-Credentials: true), non-constant-time API key hash comparison, weak default mainnet apiKeyHash on 0.0.0.0:9053

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000341` (Local Audit Ref: `ERGO-27`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `src/main/scala/org/ergoplatform/http/ErgoHttpService.scala:25-38` (`corsResponseHeaders`, `respondWithHeaders`)
  - `src/main/scala/scorex/core/api/http/CorsHandler.scala:16-30`
  - `src/main/scala/scorex/core/api/http/ApiDirectives.scala:12-22` (`withAuth`)
  - `src/main/resources/mainnet.conf:154-156`, `src/main/resources/application.conf:443-453`
- **Root Cause**:
  1. `RESTApiSettings.corsAllowedOrigin` is parsed (`ergo-core/.../Settings.scala:18`) and documented as prohibiting CORS when omitted, but is never referenced anywhere. `ErgoHttpService` unconditionally emits `Access-Control-Allow-Origin: *`, `Access-Control-Allow-Credentials: true` (also invalid per Fetch spec alongside `*`), and `Access-Control-Allow-Headers: ..., api_key` on all responses and `OPTIONS` preflights.
  2. `ApiDirectives.withAuth` compares hex digests using `settings.apiKeyHash.contains(keyHashStr)` (`String.equals`, short-circuiting non-constant-time comparison) and fails open (`pass`) if `apiKeyHash` is empty/null.
  3. `mainnet.conf` defaults to `bindAddress = "0.0.0.0:9053"` and `apiKeyHash = Blake2b256("hello")`, exposing privileged routes (`/wallet/*`, `/node/shutdown`, `/peers/connect`, `/scan/*`) on all interfaces if operators do not override both settings.
- **Minimal Fix**: Wire `RESTApiSettings.corsAllowedOrigin` into `ErgoHttpService`/`CorsHandler` (disable CORS headers when `None`, never send `Allow-Credentials: true` with `*`); decode and compare API key hashes using `java.security.MessageDigest.isEqual` (and reject empty `apiKeyHash` on mainnet); default `bindAddress` to `127.0.0.1:9053` and require operator-supplied `apiKeyHash`.
