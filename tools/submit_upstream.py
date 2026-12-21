#!/usr/bin/env python3
"""Safely submit a verified finding's upstream GitHub Issue under WhiteChainHunter identity."""

from __future__ import annotations

import argparse
import datetime
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
EXPECTED_USER = "WhiteChainHunter"


def load_token() -> str:
    token = os.environ.get("WHITECHAINHUNTER_GH_TOKEN", "").strip()
    if not token:
        token_path = Path.home() / ".config" / "whitechainhunter" / "gh_token"
        if token_path.exists():
            token = token_path.read_text(encoding="utf-8").strip()
    if not token:
        raise SystemExit(
            "ERROR: Missing GitHub token. Set WHITECHAINHUNTER_GH_TOKEN or create ~/.config/whitechainhunter/gh_token."
        )
    return token


def gh_api(method: str, url: str, token: str, payload: dict | None = None) -> dict:
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(
        url,
        data=data,
        method=method,
        headers={
            "Authorization": f"token {token}",
            "Accept": "application/vnd.github+json",
            "Content-Type": "application/json",
            "User-Agent": "Blockchain-Bug-Hunter-Submitter/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise SystemExit(f"GitHub API error {exc.code}: {body}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Submit upstream GitHub Issue for a verified finding.")
    parser.add_argument("--id", required=True, help="Finding ID, e.g. BBH-2026-2-000001")
    parser.add_argument("--execute", action="store_true", help="Actually create the GitHub Issue (default is dry-run)")
    parser.add_argument("--labels", default="", help="Optional comma-separated issue labels")
    args = parser.parse_args()

    fdir = REPO_ROOT / "findings" / args.id
    meta_path = fdir / "meta.json"
    draft_path = fdir / "upstream" / "issue_draft.md"
    if not meta_path.exists():
        raise SystemExit(f"ERROR: Finding not found: {meta_path}")

    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    sev = int(meta["severity"])
    mainnet = bool(meta["audit"]["mainnet_reachable"])
    disc_mode = meta["lifecycle"]["disclosure_mode"]

    # Hard safety guardrail: never open a public Issue for embargoed / live mainnet S0/S1 findings.
    if disc_mode == "private_advisory" or meta.get("redacted") or (sev in (0, 1) and mainnet):
        raise SystemExit(
            f"BLOCKED BY DISCLOSURE_POLICY.md: {args.id} (S{sev}, mainnet={mainnet}, mode={disc_mode}) "
            "must be reported privately via GitHub Private Vulnerability Reporting or SECURITY.md, "
            "NOT via a public GitHub Issue."
        )

    if meta["upstream"].get("url"):
        raise SystemExit(f"ERROR: Upstream link already recorded for {args.id}: {meta['upstream']['url']}")

    if not draft_path.exists():
        raise SystemExit(f"ERROR: Missing issue draft: {draft_path}")

    layers_tag = "".join(f"[{l}]" for l in meta["audit"]["layers"])
    issue_title = f"[S{sev}]{layers_tag} {meta['title']} ({args.id})"
    issue_body = draft_path.read_text(encoding="utf-8")
    target_org = meta["target"]["org"]
    target_repo = meta["target"]["repo"]

    print(f"Target Repo : {target_org}/{target_repo}")
    print(f"Issue Title : {issue_title}")
    print(f"Body Length : {len(issue_body)} chars")

    if not args.execute:
        print("\n[DRY-RUN] Re-run with --execute after human approval to create the upstream issue.")
        return

    token = load_token()
    user = gh_api("GET", "https://api.github.com/user", token)
    if user.get("login") != EXPECTED_USER:
        raise SystemExit(
            f"IDENTITY MISMATCH: Token belongs to '{user.get('login')}', expected '{EXPECTED_USER}'. Aborting!"
        )

    payload: dict = {"title": issue_title, "body": issue_body}
    labels = [x.strip() for x in args.labels.split(",") if x.strip()]
    if labels:
        payload["labels"] = labels

    created = gh_api(
        "POST",
        f"https://api.github.com/repos/{target_org}/{target_repo}/issues",
        token,
        payload,
    )
    issue_url = created["html_url"]
    today = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")

    meta["upstream"]["channel"] = "github_issue"
    meta["upstream"]["url"] = issue_url
    meta["lifecycle"]["status"] = "issue_opened"
    meta["lifecycle"]["reported_at"] = today
    meta_path.write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")

    reg_path = REPO_ROOT / "registry" / "findings.json"
    reg = json.loads(reg_path.read_text(encoding="utf-8"))
    reg["updated_at"] = today
    for idx, entry in enumerate(reg["findings"]):
        if entry["id"] == args.id:
            reg["findings"][idx] = meta
            break
    reg_path.write_text(json.dumps(reg, indent=2) + "\n", encoding="utf-8")

    subprocess.run([sys.executable, str(REPO_ROOT / "tools" / "render_site.py")], check=True)
    print(f"SUCCESS: Created upstream issue -> {issue_url}")


if __name__ == "__main__":
    main()
