#!/usr/bin/env python3
"""Authenticated 128-byte key sealing & unlocking for embargoed BBH advisories.

Cipher: AES-256-GCM
KDF   : HKDF-SHA256 (derives a unique 256-bit key per finding from the 128-byte master key + 32-byte random salt)
AAD   : Binds schema version, finding ID, unlock timestamp, and plaintext SHA-256 commitment.

Master keys MUST be stored strictly outside this public repository (e.g. ~/.config/whitechainhunter/keys/).
"""

from __future__ import annotations

import argparse
import base64
import datetime
import hashlib
import json
import os
import secrets
import subprocess
import sys
from pathlib import Path

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF

REPO_ROOT = Path(__file__).resolve().parent.parent
SCHEMA = "bbh-sealed-advisory/v1"
EXPECTED_KEY_BYTES = 128


def load_key_bytes(key_file: str | None, key_hex: str | None) -> bytes:
    raw_hex = ""
    if key_hex:
        raw_hex = key_hex.strip()
    elif key_file:
        raw_hex = Path(key_file).read_text(encoding="utf-8").strip()
    else:
        raise SystemExit("ERROR: Provide either --key-file or --key-hex.")

    try:
        key_bytes = bytes.fromhex(raw_hex)
    except ValueError as exc:
        raise SystemExit(f"ERROR: Key must be valid hexadecimal: {exc}")

    if len(key_bytes) != EXPECTED_KEY_BYTES:
        raise SystemExit(
            f"ERROR: Expected {EXPECTED_KEY_BYTES}-byte ({EXPECTED_KEY_BYTES * 2} hex char) key, "
            f"got {len(key_bytes)} bytes."
        )
    return key_bytes


def key_fingerprint(key_bytes: bytes) -> str:
    return hashlib.sha256(b"bbh-key-fingerprint/v1:" + key_bytes).hexdigest()


def derive_subkey(master_key: bytes, salt: bytes, finding_id: str) -> bytes:
    hkdf = HKDF(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        info=f"BBH-SEAL-v1|{finding_id}|AES-256-GCM".encode("utf-8"),
    )
    return hkdf.derive(master_key)


def cmd_keygen(args: argparse.Namespace) -> None:
    out_path = Path(args.out).expanduser().resolve()
    if REPO_ROOT in out_path.parents or out_path == REPO_ROOT:
        raise SystemExit("REFUSED: Never write a 128-byte master key inside the public repository!")
    if out_path.exists() and not args.force:
        raise SystemExit(f"ERROR: Key file already exists: {out_path} (pass --force to overwrite)")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    key_bytes = secrets.token_bytes(EXPECTED_KEY_BYTES)
    key_hex = key_bytes.hex()
    fd = os.open(out_path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8") as fh:
        fh.write(key_hex + "\n")
    os.chmod(out_path, 0o600)
    print(f"Generated {EXPECTED_KEY_BYTES}-byte ({EXPECTED_KEY_BYTES * 8}-bit) key -> {out_path}")
    print(f"Key ID          : {args.key_id}")
    print(f"Key Fingerprint : {key_fingerprint(key_bytes)}")


def seal_plaintext(
    master_key: bytes,
    finding_id: str,
    key_id: str,
    plaintext_text: str,
    unlock_after_iso: str,
    window_days: int,
) -> dict:
    plaintext_bytes = plaintext_text.encode("utf-8")
    plaintext_sha256 = hashlib.sha256(plaintext_bytes).hexdigest()
    salt = os.urandom(32)
    nonce = os.urandom(12)
    subkey = derive_subkey(master_key, salt, finding_id)
    aad = f"BBH-SEAL-v1|{finding_id}|{unlock_after_iso}|{plaintext_sha256}"
    ciphertext = AESGCM(subkey).encrypt(nonce, plaintext_bytes, aad.encode("utf-8"))
    now_iso = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    return {
        "schema": SCHEMA,
        "finding_id": finding_id,
        "key_id": key_id,
        "key_bytes": EXPECTED_KEY_BYTES,
        "key_fingerprint_sha256": key_fingerprint(master_key),
        "cipher": "AES-256-GCM",
        "kdf": "HKDF-SHA256",
        "sealed_at": now_iso,
        "unlock_after": unlock_after_iso,
        "disclosure_window_days": window_days,
        "plaintext_bytes": len(plaintext_bytes),
        "plaintext_sha256": plaintext_sha256,
        "salt_hex": salt.hex(),
        "nonce_hex": nonce.hex(),
        "aad": aad,
        "ciphertext_b64": base64.b64encode(ciphertext).decode("ascii"),
    }


def decrypt_payload(master_key: bytes, payload: dict) -> str:
    if payload.get("schema") != SCHEMA:
        raise SystemExit(f"ERROR: Unsupported schema: {payload.get('schema')}")
    expected_fp = payload.get("key_fingerprint_sha256")
    actual_fp = key_fingerprint(master_key)
    if expected_fp and expected_fp != actual_fp:
        raise SystemExit(
            f"ERROR: Key fingerprint mismatch for {payload.get('finding_id')} "
            f"(expected {expected_fp[:16]}..., got {actual_fp[:16]}...)"
        )
    finding_id = payload["finding_id"]
    salt = bytes.fromhex(payload["salt_hex"])
    nonce = bytes.fromhex(payload["nonce_hex"])
    aad = payload["aad"].encode("utf-8")
    ciphertext = base64.b64decode(payload["ciphertext_b64"])
    subkey = derive_subkey(master_key, salt, finding_id)
    plaintext_bytes = AESGCM(subkey).decrypt(nonce, ciphertext, aad)
    actual_sha = hashlib.sha256(plaintext_bytes).hexdigest()
    if actual_sha != payload["plaintext_sha256"]:
        raise SystemExit(
            f"ERROR: Plaintext SHA-256 commitment mismatch! Expected {payload['plaintext_sha256']}, got {actual_sha}"
        )
    return plaintext_bytes.decode("utf-8")


def cmd_seal(args: argparse.Namespace) -> None:
    master_key = load_key_bytes(args.key_file, args.key_hex)
    plaintext = Path(args.input).read_text(encoding="utf-8")
    payload = seal_plaintext(
        master_key=master_key,
        finding_id=args.id,
        key_id=args.key_id,
        plaintext_text=plaintext,
        unlock_after_iso=args.unlock_after,
        window_days=args.window_days,
    )
    out_path = Path(args.output)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Sealed {args.id} -> {out_path} (sha256={payload['plaintext_sha256']})")


def cmd_unlock(args: argparse.Namespace) -> None:
    master_key = load_key_bytes(args.key_file, args.key_hex)
    fdir = REPO_ROOT / "findings" / args.id
    enc_path = Path(args.input) if args.input else fdir / "REPORT.enc.json"
    if not enc_path.exists():
        raise SystemExit(f"ERROR: Encrypted payload not found: {enc_path}")
    payload = json.loads(enc_path.read_text(encoding="utf-8"))
    plaintext = decrypt_payload(master_key, payload)

    if args.write:
        (fdir / "REPORT.md").write_text(plaintext, encoding="utf-8")
        meta_path = fdir / "meta.json"
        if meta_path.exists():
            today = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            meta["redacted"] = False
            if isinstance(meta.get("encryption"), dict):
                meta["encryption"]["sealed"] = False
                meta["encryption"]["unlocked_at"] = today
            meta["lifecycle"]["status"] = "disclosed"
            meta["lifecycle"]["disclosed_at"] = today
            if args.title:
                meta["title"] = args.title
            meta_path.write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
            sync_registry_entry(meta, today)
        print(f"UNLOCKED & VERIFIED {args.id} -> {fdir / 'REPORT.md'} (sha256={payload['plaintext_sha256']})")
    else:
        print(plaintext)


def sync_registry_entry(meta: dict, today: str) -> None:
    reg_path = REPO_ROOT / "registry" / "findings.json"
    reg = json.loads(reg_path.read_text(encoding="utf-8"))
    reg["updated_at"] = today
    for idx, entry in enumerate(reg.get("findings", [])):
        if entry.get("id") == meta.get("id"):
            reg["findings"][idx] = meta
            break
    reg_path.write_text(json.dumps(reg, indent=2) + "\n", encoding="utf-8")


def cmd_unlock_all(args: argparse.Namespace) -> None:
    master_key = load_key_bytes(args.key_file, args.key_hex)
    findings_dir = REPO_ROOT / "findings"
    today = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")
    unlocked = 0

    for fdir in sorted(findings_dir.iterdir()):
        enc_path = fdir / "REPORT.enc.json"
        if not enc_path.exists():
            continue
        payload = json.loads(enc_path.read_text(encoding="utf-8"))
        if args.key_id and payload.get("key_id") != args.key_id:
            continue
        plaintext = decrypt_payload(master_key, payload)
        # Extract real title from first markdown heading `# [ID] Title`
        first_line = next((ln.strip() for ln in plaintext.splitlines() if ln.strip()), "")
        extracted_title = None
        prefix = f"# [{fdir.name}] "
        if first_line.startswith(prefix):
            extracted_title = first_line[len(prefix):].strip()

        if args.write:
            (fdir / "REPORT.md").write_text(plaintext, encoding="utf-8")
            meta_path = fdir / "meta.json"
            if meta_path.exists():
                meta = json.loads(meta_path.read_text(encoding="utf-8"))
                meta["redacted"] = False
                if extracted_title:
                    meta["title"] = extracted_title
                if isinstance(meta.get("encryption"), dict):
                    meta["encryption"]["sealed"] = False
                    meta["encryption"]["unlocked_at"] = today
                meta["lifecycle"]["status"] = "disclosed"
                meta["lifecycle"]["disclosed_at"] = today
                meta_path.write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
                sync_registry_entry(meta, today)
        unlocked += 1
        print(f"Verified & {'unlocked' if args.write else 'checked'} {fdir.name} (sha256={payload['plaintext_sha256'][:16]}...)")

    if args.write and unlocked > 0:
        subprocess.run([sys.executable, str(REPO_ROOT / "tools" / "render_site.py")], check=True)
    print(f"Total processed for key_id={args.key_id or '*'}: {unlocked}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Seal or unlock embargoed BBH advisories with a 128-byte symmetric key.")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_kg = sub.add_parser("keygen", help="Generate a 128-byte random master key outside the repo")
    p_kg.add_argument("--out", required=True)
    p_kg.add_argument("--key-id", required=True)
    p_kg.add_argument("--force", action="store_true")
    p_kg.set_defaults(func=cmd_keygen)

    p_seal = sub.add_parser("seal", help="Encrypt a plaintext advisory into REPORT.enc.json")
    p_seal.add_argument("--id", required=True)
    p_seal.add_argument("--key-id", required=True)
    p_seal.add_argument("--key-file")
    p_seal.add_argument("--key-hex")
    p_seal.add_argument("--input", required=True)
    p_seal.add_argument("--output", required=True)
    p_seal.add_argument("--unlock-after", required=True)
    p_seal.add_argument("--window-days", type=int, default=15)
    p_seal.set_defaults(func=cmd_seal)

    p_un = sub.add_parser("unlock", help="Decrypt and verify a single sealed finding")
    p_un.add_argument("--id", required=True)
    p_un.add_argument("--key-file")
    p_un.add_argument("--key-hex")
    p_un.add_argument("--input")
    p_un.add_argument("--write", action="store_true", help="Overwrite REPORT.md and update meta/registry")
    p_un.add_argument("--title", help="Optional plaintext title override when --write is set")
    p_un.set_defaults(func=cmd_unlock)

    p_ua = sub.add_parser("unlock-all", help="Verify or unlock all sealed findings matching --key-id")
    p_ua.add_argument("--key-id", default="")
    p_ua.add_argument("--key-file")
    p_ua.add_argument("--key-hex")
    p_ua.add_argument("--write", action="store_true", help="Decrypt in-place, update registry, and re-render site")
    p_ua.set_defaults(func=cmd_unlock_all)

    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
