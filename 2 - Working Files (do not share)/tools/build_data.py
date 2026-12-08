#!/usr/bin/env python3
"""Build site/data/listings.js (and the CSV export) from source/listings.json, the one data file.

  python3 tools/build_data.py            build from the verified master file
  python3 tools/build_data.py --preview  layout preview only, built from unverified research candidates;
                                         every listing is marked "call to check" and the page shows PREVIEW DATA.
"""
import csv, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "source")
SITE = os.path.join(ROOT, "site")

CATEGORIES = [
    ("food", "Food"),
    ("housing", "Housing"),
    ("utilities", "Heat, power and water"),
    ("health", "Health care"),
    ("prescriptions", "Medicine costs"),
    ("mental-health", "Mental health and crisis"),
    ("womens-lgbtq-health", "Women's and LGBTQ+ health"),
    ("jobs", "Jobs and training"),
    ("veterans", "Veterans"),
    ("legal", "Legal help"),
    ("voting", "Voting"),
    ("farmers", "Farmers"),
]

PUBLIC_FIELDS = ["id", "name", "cat", "sub", "counties", "statewide", "address", "phone", "phone_label", "website",
                 "offer", "cost", "eligibility", "languages", "hours", "source", "verified", "level", "help", "office_only", "i18n"]


def county_names():
    geo = json.load(open(os.path.join(SRC, "geo", "mi_counties_500k.geojson")))
    return sorted(f["properties"]["BASENAME"] for f in geo["features"])


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60]


def load_master():
    path = os.path.join(SRC, "listings.json")
    return json.load(open(path))


def load_preview():
    out = []
    cdir = os.path.join(ROOT, "notes", "research", "candidates")
    for fn in sorted(os.listdir(cdir)):
        if not fn.endswith(".json"):
            continue
        d = json.load(open(os.path.join(cdir, fn)))
        for c in d.get("candidates", []):
            if c.get("status") == "could not read":
                continue
            out.append({
                "id": slug(d["category"] + " " + c["name"]), "name": c["name"], "cat": d["category"], "sub": c.get("subcategory", ""),
                "counties": c.get("counties") or [], "statewide": bool(c.get("statewide")),
                "address": c.get("address", ""), "phone": c.get("phone", ""), "phone_label": c.get("phone_label", ""),
                "website": c.get("website", ""), "offer": c.get("offer", ""), "cost": c.get("cost", ""),
                "eligibility": c.get("eligibility", ""), "languages": c.get("languages", ""), "hours": c.get("hours", ""),
                "source": c.get("source", ""), "verified": d.get("researched_on", ""), "level": "call", "help": 2,
            })
    return {"updated": "2026-12-07", "listings": out}


def validate(data, counties):
    errs = []
    ids = set()
    cats = {c for c, _ in CATEGORIES}
    for l in data["listings"]:
        if l["id"] in ids:
            errs.append("duplicate id " + l["id"])
        ids.add(l["id"])
        if l["cat"] not in cats:
            errs.append("%s: unknown category %s" % (l["id"], l["cat"]))
        for c in l.get("counties", []):
            if c not in counties:
                errs.append("%s: unknown county %r" % (l["id"], c))
        if not l.get("statewide") and not l.get("counties"):
            errs.append("%s: no counties and not statewide" % l["id"])
        if not l.get("source", "").startswith("https://"):
            errs.append("%s: source is not an https URL" % l["id"])
        if l.get("website") and not l["website"].startswith("https://"):
            errs.append("%s: website is not https" % l["id"])
        if l.get("level") not in ("confirmed", "call"):
            errs.append("%s: level must be confirmed or call" % l["id"])
        for k, v in l.items():
            if isinstance(v, str) and ("—" in v or "–" in v):
                errs.append("%s: dash character in %s" % (l["id"], k))
    return errs


def main():
    preview = "--preview" in sys.argv
    counties = county_names()
    data = load_preview() if preview else load_master()
    errs = validate(data, counties)
    if errs:
        print("\n".join(errs[:80]))
        if not preview:
            sys.exit("build stopped: %d problems" % len(errs))
        # preview: drop bad rows instead of stopping
        bad = {e.split(":")[0] for e in errs}
        data["listings"] = [l for l in data["listings"] if l["id"] not in bad]
    listings = [{k: l[k] for k in PUBLIC_FIELDS if k in l} for l in data["listings"]]
    out = {"updated": data["updated"], "preview": preview,
           "categories": [{"id": c, "label": {"en": lbl}} for c, lbl in CATEGORIES],
           "counties": counties, "listings": listings}
    tr = os.path.join(SRC, "i18n", "categories.json")
    if os.path.exists(tr):
        labels = json.load(open(tr))
        for c in out["categories"]:
            c["label"].update(labels.get(c["id"], {}))
    with open(os.path.join(SITE, "data", "listings.js"), "w") as fh:
        fh.write("/* Generated by tools/build_data.py from source/listings.json. Do not edit by hand. */\nwindow.MHF_DATA = ")
        json.dump(out, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write(";\n")
    if not preview:
        exp = os.path.join(ROOT, "exports")
        os.makedirs(exp, exist_ok=True)
        with open(os.path.join(exp, "michigan-help-finder.csv"), "w", newline="") as fh:
            w = csv.writer(fh)
            cols = ["name", "cat", "sub", "statewide", "counties", "address", "phone", "website", "offer", "eligibility", "cost", "hours", "languages", "source", "verified", "level"]
            w.writerow(cols)
            for l in listings:
                w.writerow([("; ".join(l.get(c) or []) if c == "counties" else l.get(c, "")) for c in cols])
    print(("PREVIEW " if preview else "") + "listings", len(listings), "problems", len(errs))


if __name__ == "__main__":
    main()
