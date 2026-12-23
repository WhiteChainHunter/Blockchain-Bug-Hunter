# [BBH-2026-2-000125] xelis_daemon: P2P X25519 key exchange reuses ChaCha20-Poly1305 (key, nonce=0) across both peers, omits was_contributory check, and races on 1 GiB key rotation

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000125` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L4` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_daemon/src/p2p/connection.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/p2p/connection.rs#L177-L203) — `exchange_keys` calling `rotate_key(secret, CipherSide::Both)` resetting both nonces to 0
- [`xelis_daemon/src/p2p/encryption.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/p2p/encryption.rs#L128-L203) — `rotate_key` / `encrypt_packet` / `decrypt_packet`
- [`xelis_daemon/src/p2p/diffie_hellman.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/p2p/diffie_hellman.rs#L88-L90) — `get_shared_secret` omitting `was_contributory()` check
- [`xelis_daemon/src/p2p/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/p2p/mod.rs#L1867-L1880, L2035-L2039) — Async `read_peer_packet_task` decrypting ahead before `KeyExchange` rotates peer key

## Root Cause & Invariant Violation

Both peers set the identical X25519 `secret` via `rotate_key(secret, CipherSide::Both)` with `nonce = 0` and immediately encrypt their session keys `(K_A, K_B)` under the exact same `(secret, nonce=0)` ChaCha20-Poly1305 keystream. `get_shared_secret` never checks `shared_secret.was_contributory()`. Furthermore, `read_peer_packet_task` buffers up to 8 decrypted packets ahead while `listen_connection` rotates peer keys asynchronously.

## Impact

Undermines confidentiality/authenticity of P2P session key exchange (including pinned DH keys), accepts zero shared secrets from low-order keys, and causes false disconnects at 1 GiB key rotation.

## Offline Verification

Verified in `connection.rs:177-203`, `diffie_hellman.rs:88-90`, and `p2p/mod.rs:1867-2039` on both `master` and `dev` (`d4486297`).

## Defensive Remediation

Derive distinct directional keys via HKDF/BLAKE3 with initiator/responder domain labels, reject `!shared_secret.was_contributory()`, and handle peer key rotation synchronously inside `read_peer_packet_task`.
