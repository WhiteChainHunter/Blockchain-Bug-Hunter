#!/usr/bin/env python3
"""Pre-push integrity, disclosure policy, and public-information-only hygiene gate."""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
ID_RE = re.compile(r"^BBH-(\d{4})-([0-4])-(\d{6})$")

SECRET_PATTERNS = [
    ("GitHub classic PAT", re.compile(r"ghp_[A-Za-z0-9]{20,}")),
    ("GitHub fine-grained PAT", re.compile(r"github_pat_[A-Za-z0-9_]{20,}")),
    ("GitHub OAuth/App token", re.compile(r"gh[ousr]_[A-Za-z0-9]{20,}")),
    ("Private key block", re.compile(r"BEGIN [A-Z0-9 ]*PRIVATE KEY")),
    ("Local Linux home path", re.compile(r"/home/[a-zA-Z0-9._-]+/")),
    ("Local macOS home path", re.compile(r"/Users/[a-zA-Z0-9._-]+/")),
    ("Local Windows user path", re.compile(r"[A-Za-z]:\\Users\\")),
]

EMAIL_RE = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
ALLOWED_EMAIL_DOMAINS = (
    "users.noreply.github.com",
    "example.com",
    "example.org",
)

SEVERITY_LABELS = {0: "Critical", 1: "High", 2: "Medium", 3: "Low", 4: "Info"}


def get_repo_files() -> list[Path]:
    res = subprocess.run(
        ["git", "-C", str(REPO_ROOT), "ls-files", "--cached", "--others", "--exclude-standard"],
        capture_output=True,
        text=True,
        check=True,
    )
    files = []
    for rel in res.stdout.splitlines():
        p = REPO_ROOT / rel
        if p.is_file():
            files.append(p)
    return files


def scan_public_hygiene(files: list[Path], errors: list[str]) -> None:
    self_path = Path(__file__).resolve()
    local_keys: list[tuple[str, str]] = []
    key_dir = Path.home() / ".config" / "whitechainhunter" / "keys"
    if key_dir.is_dir():
        for kf in key_dir.glob("*.key"):
            try:
                val = kf.read_text(encoding="utf-8").strip()
                if len(val) >= 64:
                    local_keys.append((kf.name, val))
            except OSError:
                pass

    for p in files:
        if p.resolve() == self_path:
            continue
        try:
            text = p.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        rel = p.relative_to(REPO_ROOT)
        for kname, kval in local_keys:
            if kval in text or kval[:64] in text:
                errors.append(f"[HYGIENE] {rel}: leaked local master key material ({kname})")
        for label, pat in SECRET_PATTERNS:
            if pat.search(text):
                errors.append(f"[HYGIENE] {rel}: matched forbidden pattern '{label}'")
        for match in EMAIL_RE.finditer(text):
            email = match.group(0).lower()
            domain = email.split("@", 1)[1]
            if not any(domain == d or domain.endswith("." + d) for d in ALLOWED_EMAIL_DOMAINS):
                errors.append(f"[HYGIENE] {rel}: non-public/personal email detected '{email}'")


def validate_registry_and_findings(errors: list[str]) -> None:
    counter_path = REPO_ROOT / "registry" / "counter.json"
    projects_path = REPO_ROOT / "registry" / "projects.json"
    findings_path = REPO_ROOT / "registry" / "findings.json"

    for rp in (counter_path, projects_path, findings_path):
        if not rp.exists():
            errors.append(f"[REGISTRY] Missing required file: {rp.relative_to(REPO_ROOT)}")
            return

    counter = json.loads(counter_path.read_text(encoding="utf-8"))
    findings_reg = json.loads(findings_path.read_text(encoding="utf-8"))
    next_id = int(counter.get("next_id", 0))
    seen_ids: set[str] = set()
    seen_seqs: set[int] = set()

    findings_dir = REPO_ROOT / "findings"
    disk_dirs = sorted(
        d.name for d in findings_dir.iterdir() if d.is_dir() and not d.name.startswith(".")
    )

    reg_by_id = {}
    for item in findings_reg.get("findings", []):
        fid = item.get("id", "")
        reg_by_id[fid] = item

    if sorted(reg_by_id.keys()) != disk_dirs:
        errors.append(
            f"[SYNC] registry/findings.json IDs {sorted(reg_by_id.keys())} != findings/ dirs {disk_dirs}"
        )

    for fid in disk_dirs:
        m = ID_RE.match(fid)
        if not m:
            errors.append(f"[ID] Invalid finding directory ID format: {fid}")
            continue
        id_sev = int(m.group(2))
        id_seq = int(m.group(3))
        if fid in seen_ids or id_seq in seen_seqs:
            errors.append(f"[ID] Duplicate ID or global sequence number: {fid}")
        seen_ids.add(fid)
        seen_seqs.add(id_seq)
        if id_seq >= next_id:
            errors.append(f"[COUNTER] {fid} sequence {id_seq} >= registry/counter.json next_id ({next_id})")

        fdir = findings_dir / fid
        meta_path = fdir / "meta.json"
        report_path = fdir / "REPORT.md"
        if not meta_path.exists() or not report_path.exists():
            errors.append(f"[FINDING] {fid}: missing meta.json or REPORT.md")
            continue

        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        if meta.get("id") != fid:
            errors.append(f"[FINDING] {fid}: meta.id ({meta.get('id')}) != directory name")
        if meta.get("severity") != id_sev:
            errors.append(f"[FINDING] {fid}: meta.severity ({meta.get('severity')}) != ID severity digit ({id_sev})")
        if meta.get("severity_label") != SEVERITY_LABELS.get(id_sev):
            errors.append(f"[FINDING] {fid}: severity_label mismatch")

        audit = meta.get("audit", {})
        lifecycle = meta.get("lifecycle", {})
        encryption = meta.get("encryption") or {}
        status = lifecycle.get("status")
        mainnet = bool(audit.get("mainnet_reachable"))
        redacted = bool(meta.get("redacted"))
        sealed = bool(encryption.get("sealed"))

        # Validate sealed encrypted payload integrity when encryption.sealed=true.
        if sealed:
            enc_path = fdir / "REPORT.enc.json"
            if not redacted:
                errors.append(f"[SEAL] {fid}: sealed encrypted finding must have redacted=true")
            if not enc_path.exists():
                errors.append(f"[SEAL] {fid}: sealed finding missing REPORT.enc.json")
            else:
                try:
                    enc_obj = json.loads(enc_path.read_text(encoding="utf-8"))
                    if enc_obj.get("finding_id") != fid:
                        errors.append(f"[SEAL] {fid}: REPORT.enc.json finding_id mismatch")
                    if enc_obj.get("key_bytes") != 128:
                        errors.append(f"[SEAL] {fid}: REPORT.enc.json must use 128-byte key")
                    if not enc_obj.get("ciphertext_b64") or not enc_obj.get("plaintext_sha256"):
                        errors.append(f"[SEAL] {fid}: REPORT.enc.json missing ciphertext or sha256")
                except Exception as exc:
                    errors.append(f"[SEAL] {fid}: invalid REPORT.enc.json ({exc})")
            if (fdir / "verification").exists():
                errors.append(
                    f"[DISCLOSURE] {fid}: sealed embargoed finding must NOT publish plaintext verification/ before unlock"
                )

        # Responsible disclosure gate: unfixed mainnet S0/S1 must remain redacted in public repo.
        if id_sev in (0, 1) and mainnet and status not in ("fixed", "disclosed", "wontfix", "disputed", "false_positive"):
            if not redacted:
                errors.append(
                    f"[DISCLOSURE] {fid}: unfixed mainnet S{id_sev} finding MUST have redacted=true"
                )
            if (fdir / "verification").exists():
                errors.append(
                    f"[DISCLOSURE] {fid}: redacted embargoed finding must NOT publish verification/ in public repo"
                )


def main() -> None:
    errors: list[str] = []
    files = get_repo_files()
    scan_public_hygiene(files, errors)
    validate_registry_and_findings(errors)

    if errors:
        print("VALIDATION FAILED:", file=sys.stderr)
        for e in errors:
            print("  -", e, file=sys.stderr)
        sys.exit(1)

    print(f"VALIDATION PASSED: {len(files)} public files checked, zero hygiene/policy violations.")


if __name__ == "__main__":
    main()
