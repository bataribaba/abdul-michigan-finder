# Instructions: Michigan Help Finder

Read this first. It sets the rules for any chat or teammate working on this project. The full plan, research and his own messages are in `BUILD-PLAN.md` in this folder. This file is the short version of how to act on it.

## Current state (2026-12-07)

- Nothing has been built. Only `BUILD-PLAN.md` exists.
- **Do not build, research at scale, or publish anything until Mr. Faraaz says "go".** Phase 0 (research, no build) starts only after that go.
- Open decisions in `BUILD-PLAN.md` section 3 need his answers before Phase 1. Ask him for them in one round.

## Who and what

- Mr. Faraaz is the user. Address him as **Mr. Faraaz** in every reply.
- Goal: a paid job with Senator-elect Abdul El-Sayed's team, through a free Michigan help directory built as a work sample.
- The site is a concept by Mr. Faraaz. It is not an official campaign or Senate product. Every public page carries the non-affiliation line from `BUILD-PLAN.md` section 3.1.

## Hard rules

1. **Plan, approve, then build.** After approval, change only what he names.
2. **Verify every listing on the organisation's own website.** Memory and search snippets are leads, not sources. Record the exact URL and the date read. Drop anything that cannot be confirmed and list it in `notes/qc/dropped.md`.
3. **Never claim endorsement.** Use "related to his priority on X". Use "endorsed" only when a public source shows he endorsed that exact organisation, and store that link in `endorsed_source`.
4. **Add nothing he did not ask for. Show nothing that is not built.**
5. **Copy is human.** No em dashes, no slogans, no invented taglines. Run `humanizer:humanizer` on all copy.
6. **Keep partisan content out of the finder.** The game (decision 3.4) stays a separate, optional page until he decides.
7. **He deploys and sends everything himself.** Never deploy, post, message or email anyone. Drafts only.
8. **Never name the hosting company** in anything shown or written for others.
9. **No logo design, certified translation or native-speaker review** is offered. Do not present a team.
10. **Security:** render data with `textContent`, never `innerHTML`. No CDNs, no trackers, no forms that collect data. `noindex` until approved.

## Working method

- Load before planning: `efficient-frontier`, `stay-within-limits`, `resource-directory-qc`, `superpowers:brainstorming`. Read `~/Desktop/Projects/PROJECT-PLAYBOOK.md` sections 3 and 5B.
- Delegate research and verification to read-only subagents, at most 3 per wave. One agent edits a given file at a time.
- Check usage between waves.
- Reuse from past projects: the ACJ Legal Help Finder (data file, verification, QC summary, layout) and the Shifa resources page (mental health listings, including national ones).

## Order of work

1. **Phase 0, research (no build):** P0.1 to P0.6 in `BUILD-PLAN.md`. Stop and show Mr. Faraaz the priority ranking, the redundancy findings and the brand capture.
2. **Phase 1, spec and design:** static design mock of the home and finder. Stop for his strike-through.
3. **Phase 2, data:** one file, `source/listings.json`. Target 100+ verified listings across the categories he approves. Stop and show counts by category and county, plus the dropped list.
4. **Phase 3, build:** static site generated from the data file.
5. **Phase 4, QC:** proofread, site test at 375px and 1280px, link and `tel:` checks, security review, the 30-item scan and the two 20-item lists from playbook section 5E.
6. **Phase 5, pitch package:** one-page PDF, draft message to Dr. Mona Mawari in his voice (he sends it), application answers in his words, video script outline, and an upload folder with a to-do list.

## Stop points (wait for Mr. Faraaz)

- Before Phase 0: the go signal and answers to section 3.
- After P0.2 and the brand capture.
- After the Phase 1 mock.
- After the Phase 2 listing counts.
- Before anything is marked finished or handed off.

## Open facts to verify, not assume

- Brenda Abdelall as transition director: only partisan sources so far.
- "Trumpcare for All" meaning: not researched (P0.5).
- Who "JD Hubbybee" is: ask him.
- Senate resume collection page and full Workable posting: not yet read in full (P0.4).
- Brand colours and fonts: not yet captured (P0.3). Use the built-in browser or Claude in Chrome, since plain fetches are blocked.

## Folder layout

```
Abdul Michigan Finder/
  0 - START HERE/        BUILD-PLAN.md, instructions.md, to-do list (later)
  1 - Share These/       one-pager, preview link, video script
  2 - Working Files (do not share)/
     source/             listings.json, brand/, michigan-counties.geojson
     site/               build
     notes/research/  notes/qc/
```
