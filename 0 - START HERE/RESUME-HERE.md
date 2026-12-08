# Resume here (paused 2026-12-07)

Mr. Faraaz paused this build to continue on another machine. Copy the whole `Abdul Michigan Finder` folder over. Read `BUILD-PLAN.md` and `instructions.md` first, then this file.

## Where it stands

Paths below are inside `2 - Working Files (do not share)/`.

- **Site shell built:** `site/` contains the Michigan map (click, drag, zoom, county card), category tabs, search, filters, crisis strip and listing cards. The red "PREVIEW DATA" banner shows whenever the build uses unchecked research.
  - Preview it with `python3 -m http.server 4620 --bind 127.0.0.1 --directory site`.
- **Research is done:** `notes/research/candidates/*.json` holds about 230 leads in 12 categories. Leads are not trusted.
- **Stage 1 verification is done for 9 of 12 categories**, in `notes/research/verified/`: food, utilities, health, womens-lgbtq-health, legal, voting, prescriptions, farmers, and mental-health (files a and b).
  - 138 listings pass the build rules. The checking rules are in `notes/research/VERIFY-BRIEF.md`.
  - The dry run is `python3 tools/merge_verified.py --check`.
- **Stopped mid-run, no output saved:**
  - Housing verification: re-run it on `candidates/housing.json`. Hint: read the MSHDA HARA county list in a real browser.
  - Jobs and veterans verification: re-run.
  - Stage 2 re-check of mental health: re-run. The brief is in the session transcript; re-create it from VERIFY-BRIEF plus the items below.

## Open items for the stage 2 re-check

All 18 items are in `notes/qc/orchestrator-review.md`. The main ones:
- Four energy-aid groups are marked statewide but serve listed counties.
- DTE, Consumers and the Flint WRAP program need a stated service area or they come out.
- The 1-800-803-7174 number is used for both SHIP and home-delivered meals.
- The Trinity Health medicine program's only source is a press release.
- Trans Lifeline is paused Dec 8 to 11. Show the pause in its hours and remove it after Dec 14.
- Amala Youth Hopeline: is it a U.S. national line?
- Centra's counties were inferred. Use its office county.
- Pines: add the after-hours crisis line 888-725-7534 to the listing text.

Decisions already made:
- The State Bar referral service is dropped because of its fee.
- MiCAL is merged into the 988 listing.
- Paid, members-only, closed and out-of-state services are dropped.

## Next steps, in order

1. Finish stage 1: housing, jobs, veterans.
2. Stage 2 re-check by fresh agents on every verified file. Crisis lines go first.
3. Apply corrections to the verified files. Run `tools/merge_verified.py` to write `source/listings.json`, then `tools/build_data.py`.
4. Build the About, Privacy and Terms pages (flagged for attorney review), plus the 404 page, robots.txt, favicon and share image.
5. Spanish and Arabic translations last, each with its AI notice.
6. Full QC pipeline (`resource-directory-qc` stages 3 to 9). Then the upload folder, the pitch package and the to-do list.

Model use: Haiku for research, Sonnet for verifying and re-checking, Opus or Fable for review and final design.
