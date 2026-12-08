# Orchestrator review of verified files (Opus, 2026-12-07)

Read every row of notes/research/verified/{farmers,food,legal,prescriptions,utilities,voting}.json. These items go to the stage 2 re-checker with the rest of the corrections. Nothing below has been changed yet.

## Utilities
1. St. Vincent de Paul (Archdiocese of Detroit), The Salvation Army (MEAP), TrueNorth emPower and United Way of South Central Michigan are marked statewide. Each is a MEAP grantee with a stated service area on its MPSC 2026 grant fact sheet. Replace statewide with the counties the fact sheet names. Keep statewide only if the sheet says all 83 counties.
2. DTE Energy, Consumers Energy and Genesee County Community Action Resource Department have no counties and are not statewide, so the build would reject them. Find the service territory stated on an official page. Genesee County CARD is a county agency: confirm that it serves Genesee County residents. If DTE or Consumers state no territory in text, drop them; they are payment-plan pages, not aid.
3. "Michigan Energy Assistance Program through Co..." needs a check that its county list matches its fact sheet.

## Food
4. Home-delivered meals through Area Agencies on Aging uses 1-800-803-7174. That number also appears in research as the MMAP or SHIP Medicare help line. Quote the page that gives it for home-delivered meals, or remove the phone.
5. Food Bank of Eastern Michigan counties were read from a map image. Keep level "call" and the note.

## Medicine costs
6. Dispensary of Hope at Trinity Health: the only source is a press release. Find a current Trinity Health page for the pharmacy program, or drop it.

## Voting, legal, farmers
7. No issues found on read-through. Legal aid offices with no single main phone show the website only, which follows the rule.

## Health and women's/LGBTQ+ health (verifier report, 2026-12-07)
8. Trans Lifeline: the verifier reports "paused Dec 8 to 11, resumes Dec 14". These dates do not line up. Quote the page exactly and settle the date.
9. Trevor Project: confirm the page says the service is open across the US. It is kept as a national line.
10. WIC phone 1-800-225-5942 comes from the michigan.gov hotlines page, not the WIC page. Quote the hotlines page.
11. The food file and the health file (SHIP) both use 1-800-803-7174. See item 4.
12. Sliding fee: Hackley, Genesee and MyCare do not state one on their pages, so cost must be empty or exactly what the page says.
13. Grand Rapids Pride Center: its Therapy Assistance Program is paused. The offer text must not list therapy help as available.

## Mental health part A (verifier report, 2026-12-07)
14. MiCAL: both official pages say to call or text 988, so it duplicates the 988 entry. Decision: merge. Keep a single 988 entry and add in its notes that 988 is how Michigan's crisis line (MiCAL) is reached. Do not list MiCAL separately.
15. Centra Wellness: its counties were inferred from board appointments, which is not allowed. Use the office county with office_only true, unless its site states a service area in text.
16. Amala Youth Hopeline (Muslim youth, 855-95-AMALA): it was dropped because no service area is stated. Re-check whether mas-ssf.org says it is a US national line. If it does, reinstate it with statewide true, help 3, level call, and give the stated hours.
17. Trans Lifeline: the page text is "paused Tue Dec 8 to Fri Dec 11, resumes Mon Dec 14". Keep it, and put the pause in hours so readers see it. Remove that note after Dec 14.
18. Gogebic, HealthWest and DWIHN: the research phones were not found on their sites. Confirm that each printed phone is the one read on its own site.

## Build rule for these files
- A listing with an empty counties list and statewide false never ships.
