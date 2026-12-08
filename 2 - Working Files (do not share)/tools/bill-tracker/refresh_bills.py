#!/usr/bin/env python3
"""Refresh the priority bill tracker from the official Congress.gov API.

Usage:
  CONGRESS_API_KEY=... python3 refresh_bills.py --out bills-data.js
  python3 refresh_bills.py --offline --out bills-data.js   # uses sample data, no network

The API key is read from the environment only. Never write it into a file.
Subjects and keywords live in topics.json next to this script.
"""
import argparse
import json
import os
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timezone

API = "https://api.congress.gov/v3/bill"
HERE = os.path.dirname(os.path.abspath(__file__))


def load_topics():
    with open(os.path.join(HERE, "topics.json"), encoding="utf-8") as f:
        return json.load(f)


def read_api_key():
    """Environment variable first, then the macOS Keychain entry 'congress-api-key'.
    The key is never printed or written to a file."""
    key = os.environ.get("CONGRESS_API_KEY")
    if key:
        return key.strip()
    if sys.platform == "darwin":
        import subprocess
        result = subprocess.run(
            ["security", "find-generic-password", "-s", "congress-api-key", "-w"],
            capture_output=True, text=True,
        )
        if result.returncode == 0 and result.stdout.strip():
            return result.stdout.strip()
    return None


def fetch_bills(api_key, congress, limit):
    params = urllib.parse.urlencode({
        "api_key": api_key,
        "format": "json",
        "limit": limit,
        "sort": "updateDate+desc",
    })
    url = f"{API}/{congress}?{params}"
    req = urllib.request.Request(url, headers={"User-Agent": "PriorityBillTracker/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8")).get("bills", [])


def tag_bills(bills, topics):
    out = []
    for b in bills:
        title = (b.get("title") or "")
        tags = []
        for topic, words in topics.items():
            if any(w.lower() in title.lower() for w in words):
                tags.append(topic)
        if not tags:
            continue
        latest = b.get("latestAction") or {}
        out.append({
            "id": f"{b.get('type', '')} {b.get('number', '')}".strip(),
            "title": title,
            "topics": tags,
            "latestAction": latest.get("text", ""),
            "latestActionDate": latest.get("actionDate", ""),
            "url": b.get("url", ""),
        })
    return out


def write_js(path, bills):
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    body = json.dumps(bills, indent=2, ensure_ascii=False)
    with open(path, "w", encoding="utf-8") as f:
        f.write(f"// Refreshed {stamp}. Source: Congress.gov API (official).\n")
        f.write(f"window.BILLS_DATA = {body};\n")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--congress", type=int, default=119)
    ap.add_argument("--limit", type=int, default=250)
    ap.add_argument("--offline", action="store_true", help="use sample file, no network")
    args = ap.parse_args()

    topics = load_topics()

    if args.offline:
        with open(os.path.join(HERE, "bills-sample.json"), encoding="utf-8") as f:
            raw = json.load(f)
    else:
        key = read_api_key()
        if not key:
            sys.exit("No API key found. Add it to the Keychain as 'congress-api-key' or set CONGRESS_API_KEY.")
        raw = fetch_bills(key, args.congress, args.limit)

    bills = tag_bills(raw, topics)
    write_js(args.out, bills)
    print(f"Wrote {len(bills)} tagged bills to {args.out}")


if __name__ == "__main__":
    main()
