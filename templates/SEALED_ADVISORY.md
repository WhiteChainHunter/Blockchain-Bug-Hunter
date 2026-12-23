# [{{ID}}] Encrypted Security Advisory (`{{KEY_ID}}` · {{WINDOW_DAYS}}-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S{{SEVERITY}} ({{SEVERITY_LABEL}})** finding has been privately submitted to upstream maintainers with a **{{WINDOW_DAYS}}-day coordinated disclosure window** (15-day default, extendable case-by-case; unlockable on or after **{{UNLOCK_AFTER}}**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`{{KEY_ID}}`) with a verifiable SHA-256 plaintext commitment. Once the disclosure window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on {{DATE}}.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `{{ID}}` |
| **Severity** | `S{{SEVERITY}}` — **{{SEVERITY_LABEL}}** |
| **Target Repository** | [{{ORG}}/{{REPO}}]({{REPO_URL}}) |
| **Pinned Commit** | `{{COMMIT}}` |
| **Audit Layer(s)** | {{LAYERS}} |
| **Mainnet Reachable** | {{MAINNET_REACHABLE}} |
| **Disclosure Channel** | Private Coordinated Disclosure (`{{CHANNEL}}`) |
| **Disclosure Window** | **{{WINDOW_DAYS}} days** (Sealed `{{SEALED_AT}}` → Unlockable `{{UNLOCK_AFTER}}`) |
| **Current Status** | `{{STATUS}}` |
| **Upstream Advisory** | {{UPSTREAM_REF}} |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `{{KEY_ID}}` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `{{KEY_FINGERPRINT}}` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `{{PLAINTEXT_SHA256}}` |
| **Plaintext Size** | `{{PLAINTEXT_BYTES}}` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{{ENC_JSON}}
```

## How to Verify & Unlock After {{UNLOCK_AFTER}}

Once the 128-byte `{{KEY_ID}}` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id {{ID}} --key-hex <256-hex-char-{{KEY_ID}}-key>

# Or unlock all {{KEY_ID}} advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id {{KEY_ID}} --key-hex <256-hex-char-{{KEY_ID}}-key> --write
```
