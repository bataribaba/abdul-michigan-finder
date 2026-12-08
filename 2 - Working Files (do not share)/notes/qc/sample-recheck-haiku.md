# Sample re-check of research claims (Haiku 5.5)

Date: 2026-12-07. Verification only. No research files were edited. Nothing was built, posted or submitted.

Method: each cited URL was fetched with WebFetch. Where the fetch returned only a page title or a script shell, the page was re-read in the browser (navigate, then get_page_text). WebFetch output is model-summarised, so every quote was re-checked against the browser text where a mismatch was alleged.

| file | claim (short) | source URL | result | evidence (exact page wording) |
|---|---|---|---|---|
| tools4abdul-inventory.md | medical-debt page: $225 billion and 300,000 Michiganders | https://tools4abdul.com/medical-debt/ | MATCH | Fetch found no meta tag; body reads "El-Sayed says the $225 billion Americans hold in medical debt should not exist" and "upwards of 300,000 Michiganders in Wayne County" (inventory attributes this to the meta description) |
| tools4abdul-inventory.md | cliposition footer: "Created by volunteers..." | https://tools4abdul.com/cliposition/ | MATCH | Browser: "Created by volunteers. Not officially affiliated with or endorsed by the Abdul for U.S. Senate campaign. It is not independent fact-checking." (page uses a curly apostrophe) |
| tools4abdul-inventory.md | wiki Reach page "Page checked October 7, 2026" | https://wiki.tools4abdul.com/en/Reach | MATCH | Browser: "Page checked October 7, 2026." |
| tools4abdul-inventory.md | cliposition "Last reviewed August 19, 2026" | https://tools4abdul.com/cliposition/ | MATCH | Browser: "Last reviewed August 19, 2026"; also "44 Issues" and "199 Embedded Clips" |
| priorities-source-notes.md | Citizens United sentence | https://abdulforsenate.com/priority/money-out-of-politics/ | MATCH | "I support legislation to overturn the disastrous Citizens United Supreme Court decision." |
| priorities-source-notes.md | lead pipes out by 2030, "seven years ahead" | https://abdulforsenate.com/priority/money-out-of-politics/ | MATCH | "get every lead pipe out of Michigan's water systems by 2030 — seven years ahead of the current federal deadline." |
| priorities-source-notes.md | farm subsidy cap $250,000 per year | https://abdulforsenate.com/priority/money-in-your-pocket/ | MATCH | "I aim to cap individual subsidy payments at $250,000 per year and reinvest those dollars into specialty crops" |
| priorities-source-notes.md | $225 billion medical debt (Medicare for All page) | https://abdulforsenate.com/priority/medicare-for-all-the-path-to-a-healthier-america/ | MATCH | "As a nation, Americans hold more than $225 billion in medical debt." |
| application-requirements.md | Senate collection open through January 3, 2027 | https://employment.senate.gov/2026-senators-elect-resume-collection/ | MATCH | "This resume collection is independent of the annual resume bank and is open now through January 3, 2027." |
| application-requirements.md | applicants must be available by January 2027 | https://employment.senate.gov/2026-senators-elect-resume-collection/ | MATCH | "Applicants must be available for career employment by January 2027." |
| application-requirements.md | Workable posting: "We're hiring in Washington, D.C. and Michigan..." | https://apply.workable.com/abdul-for-u-dot-s-senate/j/A28B763AC5/ | UNREADABLE | Fetch returned only head metadata (title, description, image). No body text. Browser re-read not performed in this pass, so the addendum's wording is not re-verified. |
| application-requirements.md | Senate Employment Office contact email | https://employment.senate.gov/2026-senators-elect-resume-collection/ | MATCH | "employmentinfo@saa.senate.gov" |
| existing-tools.md | Michigan 211 "over 27,000 programs" | https://mi211.org/ | MATCH | "Search our database of over 27,000 programs for Michiganders" |
| existing-tools.md | Michigan 211 "180+ languages" (file quotes "211 operators offer help in 180+ languages") | https://mi211.org/about-211 (redirects to https://mi211.org/about-2-1-1) | MISMATCH | Browser: "offer 211 information and referral in over 180 languages." File wording "180+" and "211 operators offer help in" do not appear. |
| existing-tools.md | Feed America: 18,135 listings, 590 cities, 83 counties | https://feedam.org/food-help/mi | MATCH | "18,135 listings (including USDA-authorized SNAP retailers) across 590 cities and 83 counties." |
| existing-tools.md | Greater Lansing Food Bank: over 140 partner agencies | https://www.greaterlansingfoodbank.org/find-food | MATCH | "GLFB works with over 140 partner agencies (pantries, community kitchens, etc.)" |
| trumpcare.md | "So if he wants to call it Trumpcare for all, like, I'm game." | https://www.atlantanewsfirst.com/2026/11/11/michigan-senator-elect-abdul-el-sayed-says-he-would-vote-trumpcare-all/ | MATCH | "So if he wants to call it Trumpcare for all, like, I'm game," he said. |
| trumpcare.md | "I don't really care what it's called." | https://www.commondreams.org/news/trumpcare | MATCH | "Now, I don't really care what it's called." (article attributes it to NBC Meet the Press) |
| trumpcare.md | X post: "This is a message for @realDonaldTrump. Donald, this is on the table." | https://www.commondreams.org/news/el-sayed-trumpcare-card | MATCH | "This is a message for @realDonaldTrump. Donald, this is on the table. Guarantee healthcare for every American, from cradle to grave." |
| trumpcare.md | White House: "radical Democrats' socialist proposal for a government takeover of healthcare." | https://www.ibtimes.co.uk/trump-reposts-el-sayed-universal-healthcare-trumpcare-proposal-1833958 | MATCH | Spokeswoman Allison Schuster described the plan as a "radical Democrats' socialist proposal for a government takeover of healthcare." |

## Counts

- MATCH: 18
- MISMATCH: 1
- NOT FOUND: 0
- UNREADABLE: 1

Total checked: 20 (4 per file, 5 files).

## Notes

- The one MISMATCH is in existing-tools.md (Michigan 211 language claim). The page wording is "over 180 languages", and the file's "180+" is a paraphrase presented as a quote.
- The one UNREADABLE is the Workable job posting body in application-requirements.md. Only the head metadata was returned.
- Two initial WebFetch results (cliposition footer and Last reviewed date) came back as title-only. Both were then confirmed in the browser, so they count as MATCH. The Reach date was also first returned as NOT FOUND and then confirmed in the browser.
- The medical-debt claim is attributed in the inventory to a meta description. No meta tag was returned by the fetch, and the wording is in the body text.
