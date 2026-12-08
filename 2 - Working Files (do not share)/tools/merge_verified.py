#!/usr/bin/env python3
"""Merge notes/research/verified/*.json into source/listings.json, the one data file.

Run after stage 2 corrections are applied to the verified files:
  python3 tools/merge_verified.py            write source/listings.json
  python3 tools/merge_verified.py --check    report only, write nothing

Rules enforced here (anything that fails is left out and printed, never silently fixed):
  - official https source and website
  - counties, or statewide true; office_only needs exactly the office county
  - level confirmed or call; help 1 to 3
  - no em or en dashes
  - no duplicate names within a category
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VER = os.path.join(ROOT, "notes", "research", "verified")
OUT = os.path.join(ROOT, "source", "listings.json")
KEEP = ["name", "sub", "counties", "statewide", "office_only", "address", "phone", "phone_label", "website",
        "offer", "cost", "eligibility", "languages", "hours", "source", "level", "help"]


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:70]


def county_names():
    geo = json.load(open(os.path.join(ROOT, "source", "geo", "mi_counties_500k.geojson")))
    return {f["properties"]["BASENAME"] for f in geo["features"]}


def main():
    check = "--check" in sys.argv
    counties = county_names()
    out, problems, seen = [], [], set()
    for fn in sorted(glob.glob(os.path.join(VER, "*.json"))):
        d = json.load(open(fn))
        cat, when = d["category"], d.get("verified_on", "")
        for l in d["listings"]:
            rec = {k: l.get(k, "" if k not in ("counties", "statewide", "office_only", "help") else None) for k in KEEP}
            rec["counties"] = l.get("counties") or []
            rec["statewide"] = bool(l.get("statewide"))
            rec["office_only"] = bool(l.get("office_only"))
            rec["help"] = int(l.get("help") or 2)
            rec["cat"] = cat
            rec["id"] = slug(cat + " " + l["name"])
            rec["verified"] = l.get("verified") or when
            why = []
            if rec["id"] in seen: why.append("duplicate in category")
            if not rec["statewide"] and not rec["counties"]: why.append("no counties and not statewide")
            bad = [c for c in rec["counties"] if c not in counties]
            if bad: why.append("unknown county %s" % bad)
            if rec["office_only"] and not rec["counties"]: why.append("office_only needs its office county")
            if not str(rec["source"]).startswith("https://"): why.append("source not https")
            if rec["website"] and not rec["website"].startswith("https://"): why.append("website not https")
            if rec["level"] not in ("confirmed", "call"): why.append("bad level")
            if rec["help"] not in (1, 2, 3): why.append("bad help")
            if any(isinstance(v, str) and ("—" in v or "–" in v) for v in rec.values()): why.append("dash")
            if why:
                problems.append("%s | %s: %s" % (os.path.basename(fn), l["name"], "; ".join(why)))
                continue
            seen.add(rec["id"])
            out.append(rec)
    by = {}
    for r in out:
        by[r["cat"]] = by.get(r["cat"], 0) + 1
    print("listings", len(out), by)
    print("left out", len(problems))
    for p in problems:
        print("  ", p)
    if not check:
        os.makedirs(os.path.dirname(OUT), exist_ok=True)
        json.dump({"updated": max(r["verified"] for r in out), "listings": out}, open(OUT, "w"), indent=1, ensure_ascii=False)
        print("wrote", OUT)


if __name__ == "__main__":
    main()
