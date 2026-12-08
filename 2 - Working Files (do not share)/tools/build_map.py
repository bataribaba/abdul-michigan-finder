#!/usr/bin/env python3
"""Build site/data/map.js from US Census cartographic boundary data (public domain).

Inputs (source/geo/, downloaded 2026-12-07 from tigerweb.geo.census.gov, Generalized_ACS2025):
  mi_counties_500k.geojson   83 Michigan counties, shoreline-clipped (Counties 500K layer)
  neighbor_states_500k.geojson  WI, OH, IN, IL outlines for context (States 500K layer)
  mi_cities.json             Census internal points for city labels (TIGERweb incorporated places)
Projection: Albers equal-area conic, standard parallels 42.5 and 46.5, centred on Michigan.
"""
import json, math, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GEO = os.path.join(ROOT, "source", "geo")
OUT = os.path.join(ROOT, "site", "data", "map.js")

W = 1000.0
LAT1, LAT2, LAT0, LON0 = math.radians(42.5), math.radians(46.5), math.radians(44.5), math.radians(-85.5)
n = (math.sin(LAT1) + math.sin(LAT2)) / 2
C = math.cos(LAT1) ** 2 + 2 * n * math.sin(LAT1)
rho0 = math.sqrt(C - 2 * n * math.sin(LAT0)) / n


def albers(lon, lat):
    lam, phi = math.radians(lon), math.radians(lat)
    rho = math.sqrt(C - 2 * n * math.sin(phi)) / n
    th = n * (lam - LON0)
    return rho * math.sin(th), -(rho0 - rho * math.cos(th))  # y down


def rings_of(geom):
    polys = geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]
    for p in polys:
        for r in p:
            yield r


def dp(points, tol):
    """Douglas-Peucker simplification."""
    if len(points) < 4:
        return points
    keep = [False] * len(points)
    keep[0] = keep[-1] = True
    stack = [(0, len(points) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = points[a]; bx, by = points[b]
        dx, dy = bx - ax, by - ay
        L = math.hypot(dx, dy)
        best, idx = 0, -1
        for i in range(a + 1, b):
            px, py = points[i]
            # closed rings start and end on the same point: use plain distance there
            d = abs(dy * px - dx * py + bx * ay - by * ax) / L if L > 1e-9 else math.hypot(px - ax, py - ay)
            if d > best:
                best, idx = d, i
        if best > tol and idx > 0:
            keep[idx] = True
            stack.append((a, idx)); stack.append((idx, b))
    return [p for p, k in zip(points, keep) if k]


def main():
    counties = json.load(open(os.path.join(GEO, "mi_counties_500k.geojson")))["features"]
    neighbors = json.load(open(os.path.join(GEO, "neighbor_states_500k.geojson")))["features"]
    cities = json.load(open(os.path.join(GEO, "mi_cities.json")))["features"]

    # bounds from Michigan only
    xs, ys = [], []
    for f in counties:
        for r in rings_of(f["geometry"]):
            for lon, lat in r:
                x, y = albers(lon, lat); xs.append(x); ys.append(y)
    minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
    pad = 0.03 * (maxx - minx)
    minx -= pad; maxx += pad; miny -= pad; maxy += pad
    k = W / (maxx - minx)
    H = round((maxy - miny) * k, 1)

    def P(lon, lat):
        x, y = albers(lon, lat)
        return ((x - minx) * k, (y - miny) * k)

    def path(geom, tol, min_area=0.0, clip=None):
        out = []
        for r in rings_of(geom):
            pts = [P(lon, lat) for lon, lat in r]
            if clip:
                bx0, by0, bx1, by1 = clip
                if all(px < bx0 or px > bx1 or py < by0 or py > by1 for px, py in pts):
                    continue
            pts = dp(pts, tol)
            if len(pts) < 4:
                continue
            area = 0.0
            for i in range(len(pts) - 1):
                area += pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1]
            if abs(area) / 2 < min_area:
                continue
            out.append("M" + "L".join("%.1f %.1f" % p for p in pts[:-1]) + "Z")
        return "".join(out)

    out_counties = []
    for f in counties:
        name = f["properties"]["BASENAME"]
        d = path(f["geometry"], 0.35, 0.6)
        # bbox and centroid of the largest ring
        best, cx, cy = 0, 0, 0
        bx0 = by0 = 1e9; bx1 = by1 = -1e9
        for r in rings_of(f["geometry"]):
            pts = [P(lon, lat) for lon, lat in r]
            a = sx = sy = 0.0
            for i in range(len(pts) - 1):
                cr = pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1]
                a += cr; sx += (pts[i][0] + pts[i + 1][0]) * cr; sy += (pts[i][1] + pts[i + 1][1]) * cr
            if abs(a) > best:
                best = abs(a); cx, cy = sx / (3 * a), sy / (3 * a)
                bx0 = min(p[0] for p in pts); bx1 = max(p[0] for p in pts)
                by0 = min(p[1] for p in pts); by1 = max(p[1] for p in pts)
        out_counties.append({"n": name, "d": d, "c": [round(cx, 1), round(cy, 1)], "b": [round(bx0, 1), round(by0, 1), round(bx1, 1), round(by1, 1)]})
    out_counties.sort(key=lambda c: c["n"])

    clip = (-W * 0.6, -H * 0.6, W * 1.6, H * 1.6)
    out_neighbors = [path(f["geometry"], 1.2, 2.0, clip) for f in neighbors]
    out_neighbors = [d for d in out_neighbors if d]

    rank = {"Detroit": 1, "Grand Rapids": 1, "Lansing": 1, "Marquette": 1, "Traverse City": 1, "Flint": 1,
            "Ann Arbor": 2, "Kalamazoo": 2, "Saginaw": 2, "Sault Ste. Marie": 2, "Alpena": 2, "Escanaba": 2, "Muskegon": 2, "Houghton": 2,
            "Port Huron": 3, "Bay City": 3, "Gaylord": 3, "Ironwood": 3}
    out_cities = []
    for f in cities:
        a = f["attributes"]
        x, y = P(float(a["INTPTLON"]), float(a["INTPTLAT"]))
        out_cities.append({"n": a["BASENAME"], "x": round(x, 1), "y": round(y, 1), "r": rank.get(a["BASENAME"], 3)})
    out_cities.sort(key=lambda c: (c["r"], c["n"]))

    data = {"w": W, "h": H, "counties": out_counties, "neighbors": out_neighbors, "cities": out_cities,
            "source": "US Census Bureau cartographic boundaries (Generalized ACS 2025, 500K), public domain"}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as fh:
        fh.write("/* Generated by tools/build_map.py. Do not edit by hand. */\nwindow.MHF_MAP = ")
        json.dump(data, fh, separators=(",", ":"))
        fh.write(";\n")
    print("counties", len(out_counties), "neighbors", len(out_neighbors), "cities", len(out_cities), "size", os.path.getsize(OUT), "viewBox", W, H)


if __name__ == "__main__":
    main()
