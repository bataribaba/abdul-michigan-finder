# Re-check brief (stage 2), Michigan Help Finder

You are a fresh, independent re-checker. Stage 1 verifiers already wrote the files in `notes/research/verified/`. Assume they made mistakes. Your job is to catch them before a person in crisis dials a wrong number.

Read `notes/research/VERIFY-BRIEF.md` first. All of its rules, field rules and the output format still apply. Read `notes/qc/orchestrator-review.md` for the open items; fix every item that touches your files.

## What you may change

- Only the verified files named in your task, edited in place, plus one log file `notes/qc/recheck-<your task name>.md`. No other file.
- Read-only on the web. Never submit forms, sign in, or enter data.

## For every listing in your files

1. Open the `source` page yourself (browser user agent with curl, then WebFetch; michigan.gov blocks plain fetches). Do not trust the stage 1 notes.
2. Re-read phone digits one by one against the page. Crisis and hotline numbers first, before anything else in your files.
3. Re-read counties, statewide, cost, eligibility, hours, languages. Fix anything the page does not say. Empty is better than a guess.
4. Check `offer` is plain, neutral, one or two sentences, and does not promise anything paused or ended.
5. Check that no field contains an em dash or en dash, and that county names are exact Michigan county names without "County".
6. If the source page can no longer be read or no longer supports the listing: set level "call" and say why in notes, or move it to `dropped` with the reason if the service is closed, paid, members-only or out of state.
7. A listing with empty counties and statewide false never ships: fix it from an official page, or drop it.
8. Set `"rechecked_on": "2026-12-08"` at the top level of each file you finish.

## Decisions already made (do not reopen)

- State Bar lawyer referral service is dropped (fee).
- MiCAL is merged into the 988 listing; one 988 entry, with a note that 988 is how Michigan's crisis line (MiCAL) is reached.
- Paid, members-only, closed and out-of-state services are dropped.
- Trans Lifeline: paused Tue Dec 8 to Fri Dec 11, resumes Mon Dec 14. Keep it, put the pause in `hours`. Remove that pause text after Dec 14.

## Log file

`notes/qc/recheck-<task>.md`: one line per change (listing, field, old, new, page). Then a list of listings you confirmed with no change. Then anything you could not read.

## Return to the orchestrator (under 300 words)

Counts: checked, changed, newly dropped, moved to "call". The changes to crisis or hotline numbers, word for word. Pages you could not read.
