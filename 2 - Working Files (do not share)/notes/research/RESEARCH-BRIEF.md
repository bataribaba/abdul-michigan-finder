# Research brief: Michigan Help Finder listings

Every category research agent follows this brief. You are finding and recording candidate listings. A separate verifier will re-read every one of them, so be exact and never fill a gap from memory.

## What this directory is

A free, statewide Michigan directory of places people can get real help: food, housing, health care, legal help and so on. Readers are working-class Michiganders, elders and first-time users. A clickable county map filters listings by the 83 counties, so **which counties each listing serves** matters as much as the phone number.

## Rules (non-negotiable)

1. **Official sources only.** Read each organisation's own website, or an official government (.gov, michigan.gov, county), court or university page. Third-party directories, 211, Reddit, Google snippets and news are for *finding* leads only, never for the facts you record.
2. **A page that loads proves nothing.** Record a detail only if you saw it in the page text. Copy the phone digits exactly as shown.
3. **The service must be open to the public** (or to a clearly stated eligible group). Membership groups, trade associations, advocacy-only groups with no direct help, and closed programs are not listings.
4. **One main phone number.** If a page lists several, pick the main or intake number and note which one it is. If there's no clear main number, leave the phone blank and keep the website.
5. **Blocked page** (403, Cloudflare, sign-in): try a real browser (the built-in browser tools: navigate, then get_page_text). If still blocked, record the candidate with `"status": "could not read"` and no details.
6. **Counties served:** record exactly what the page says (a county list, a region, or "statewide"). Use Michigan's official county names (for example "St. Clair", "Grand Traverse", "Gogebic"). If the page doesn't say, write `[]` and add a note.
7. **Prefer networks that cover the whole state county by county** (for example the regional food banks, Michigan Works! agencies, Community Mental Health agencies, Area Agencies on Aging, legal aid offices, MSU Extension). That is what makes the map useful.
8. **No politics.** Do not add campaign, party or advocacy-only organisations. Do not describe anything as endorsed by anyone.
9. **No invented wording.** `offer`, `eligibility` and `cost` use the page's own words, shortened only.
10. Do not edit any file except your own output file.

## Output

Write a JSON file: `notes/research/candidates/<category-id>.json` (the path is given in your task), shaped:

```json
{
  "category": "<category-id>",
  "researched_on": "2026-12-07",
  "candidates": [
    {
      "name": "Official name as the organisation writes it",
      "subcategory": "short plain label, e.g. 'Food bank' or 'Food pantry finder'",
      "counties": ["Wayne", "Oakland"],
      "statewide": false,
      "address": "Street, City, MI ZIP (or empty if none shown or service is phone/online only)",
      "phone": "(313) 555-0100",
      "phone_label": "main / intake / helpline / text",
      "website": "https://the org's page for this service",
      "offer": "What they offer, in the page's own words, under 30 words",
      "cost": "Free / sliding scale / as stated",
      "eligibility": "As stated, under 25 words, or empty",
      "languages": "As stated, or empty",
      "hours": "As stated, or empty",
      "source": "The exact URL where you read these details",
      "source_counties": "The exact URL where the county coverage is stated (may equal source)",
      "status": "read on official page / could not read",
      "notes": "Anything a verifier must know: conflicting values, which of several phones you chose, and why"
    }
  ],
  "rejected": [
    { "name": "...", "reason": "membership group / no public service / could not find official page / duplicate of X" }
  ]
}
```

Use straight JSON (no comments, no trailing commas). Validate it parses before you finish.

## Return to the lead (under 150 words)

Count of candidates, how many counties are covered at least once, any counties with nothing, the could-not-read list, and the file path.
