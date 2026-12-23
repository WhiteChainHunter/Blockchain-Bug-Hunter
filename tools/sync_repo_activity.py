#!/usr/bin/env python3
"""Sync upstream GitHub repository activity (pushed_at, default branch commit date, archived) into registry/projects.json."""

from __future__ import annotations

import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
PROJECTS_PATH = REPO_ROOT / "registry" / "projects.json"


def load_token() -> str:
    token = os.environ.get("WHITECHAINHUNTER_GH_TOKEN", "").strip()
    if not token:
        token_path = Path.home() / ".config" / "whitechainhunter" / "gh_token"
        if token_path.exists():
            token = token_path.read_text(encoding="utf-8").strip()
    return token


def gh_get(path: str, token: str) -> dict:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "Blockchain-Bug-Hunter-Activity-Sync/1.0",
    }
    if token:
        headers["Authorization"] = f"token {token}"
    req = urllib.request.Request(f"https://api.github.com/{path}", headers=headers)
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main() -> None:
    token = load_token()
    data = json.loads(PROJECTS_PATH.read_text(encoding="utf-8"))
    projects = data.get("projects", [])

    updated = 0
    for p in projects:
        slug = f"{p['org']}/{p['repo']}"
        try:
            info = gh_get(f"repos/{slug}", token)
            default_branch = info.get("default_branch", "main")
            pushed_at = info.get("pushed_at") or ""
            archived = bool(info.get("archived", False))

            commit_at = ""
            try:
                branch = gh_get(f"repos/{slug}/branches/{default_branch}", token)
                commit_at = (
                    branch.get("commit", {})
                    .get("commit", {})
                    .get("committer", {})
                    .get("date", "")
                )
            except urllib.error.URLError:
                pass

            latest_iso = max(pushed_at, commit_at) if (pushed_at or commit_at) else ""
            if latest_iso:
                p["repo_updated_at"] = latest_iso[:10]
                p["repo_pushed_at"] = pushed_at or latest_iso
            if commit_at:
                p["repo_default_commit_at"] = commit_at[:10]
            p["repo_archived"] = archived
            updated += 1
            print(
                f"  [OK] {slug:40s} repo_updated_at={p.get('repo_updated_at', '-')} "
                f"(default_commit={p.get('repo_default_commit_at', '-')}, archived={archived})"
            )
        except Exception as exc:
            print(f"  [WARN] {slug}: failed to query GitHub ({exc})", file=sys.stderr)

    PROJECTS_PATH.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"Synced activity for {updated}/{len(projects)} projects.")
    subprocess.run([sys.executable, str(REPO_ROOT / "tools" / "render_site.py")], check=True)


if __name__ == "__main__":
    main()
