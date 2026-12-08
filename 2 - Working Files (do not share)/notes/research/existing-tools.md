# Existing Michigan help tools: survey

Research date: 2026-12-07 (all reads on this date, unless noted).
Method: WebFetch on each URL. Where WebFetch returned 403 or an empty page, the entry falls back to WebSearch result text and is marked "search snippet only". Nothing below has been checked against a live listing, so treat entries as descriptions of the tools, not confirmation that their listings are correct.

## Status key
- READ: page fetched and described on 2026-12-07.
- SNIPPET: page could not be fetched; description comes from search result text.
- UNREADABLE: fetch failed and no usable search text.

## One line per tool

1. **211 Michigan** (https://www.mi211.org), READ.
   Covers a searchable directory of over 27,000 programs (utilities, housing, food, clothing, transportation, plus topic pages such as infant support, HIV/STI, grief). Free, 24/7, help in 180+ languages. Contact by calling 211 or texting 898211.
   County or map view: none seen. Search is by agency, program or location name.
   Searchable by category: yes ("Search for Help by Category", "Get Help by Need", "Get Help by Topic").
   Plain language: yes, short sentences, everyday words.

2. **MI Bridges** (https://www.michigan.gov/mibridges), UNREADABLE (403).
   SNIPPET (from search results at https://www.michigan.gov/mdhhs/doing-business/mibridgespartners): state benefits portal for applying and managing benefits. Includes a "Help Me Find Resources" questionnaire (pick a need such as food or utilities) that recommends state and local programs; local listings come via a partnership with Michigan 2-1-1. Help desk number 844-799-9876, hours differ between snippets.
   County or map view: not confirmed. MDHHS offices in every county are mentioned.
   Searchable by category: via the need questionnaire, not a browsable list.
   Plain language: not verified.

3. **MDHHS service pages** (https://www.michigan.gov/mdhhs), UNREADABLE (403).
   SNIPPET only: an assistance-programs page exists at https://www.michigan.gov/en/mdhhs/assistance-programs (not fetched). Covers state human services programs.
   County or map view, category search, plain language: not verified.

4. **Michigan Legal Help** (https://michiganlegalhelp.org), READ.
   Covers 16 legal topic areas (family, housing, money and debt, public assistance, immigration, employment, going to court, and others), a Guide to Legal Help for lawyer referrals, a directory of organizations and courts, legal clinics and events, and a Spanish version.
   County or map view: an interactive map for nearby legal self-help centers is mentioned; no county view described.
   Searchable by category: yes (Resource Library, browsable by topic). A "Site Search" option exists; its behavior was not described.
   Plain language: generally yes. States that it does not give legal advice.

5. **Food: Feeding America West Michigan, Find Food** (https://feedwm.org/findfood), READ.
   Covers food pantries, food club, meal sites, mobile pantries, and summer Gather 2 Grow sites. Header says the organization serves West Michigan and the Upper Peninsula. The page does not claim statewide coverage. Map tool provided by End Hunger in America.
   County or map view: yes, map plus a sorted list. Filters: county ("Alger through Wexford"), program type, open on a given day, distance, address or ZIP.
   Searchable by category: yes, by program type.
   Plain language: yes, short direct wording.
   Note: page text is long (about 194,000 characters); only the first 100,000 were read, and the list of programs was not checked.
   Other food locators (SNIPPET only): Feeding America's national finder at https://www.feedingamerica.org/find-your-local-foodbank. Michigan Department of Education TEFAP page at https://www.michigan.gov/mde/services/food/food-distribution/household-food-distribution/the-emergency-food-assistance-program/where-can-i-get-tefap (not fetched).

6. **Michigan Secretary of State, voter information** (https://www.michigan.gov/sos/elections), UNREADABLE (403).
   SNIPPET (search results): the official tool is the Michigan Voter Information Center, linked from Michigan.gov/Vote. It looks up polling place by address or driver's license number and shows address, precinct, and a ballot preview. Early voting site lookup opens 60 days before Election Day. A clerk lookup finds local clerks. The mvic.sos.state.mi.us/Voter lookup returned 403 on direct fetch.
   County or map view: not confirmed.
   Searchable by category: no; it is a single-purpose lookup.
   Plain language: not verified.
   Note: this is an official government lookup, not a general help directory.

7. **Michigan Veterans Affairs Agency, Veteran Service Officer locator** (https://www.michigan.gov/vso), UNREADABLE (403).
   SNIPPET (search results): county filter search at https://www.michigan.gov/mvaa/county-filter-search-locations. Lists Veteran Service Officers by county of residence, with List View and Map View per snippet. Agency phone 800-MICH-VET (800-642-4838). A July 2026 MVAA release notes a new Ionia County office.
   County or map view: yes per snippet (county-based, map view offered). Not confirmed by direct read.
   Searchable by category: no; county-based lookup.
   Plain language: not verified.

8. **MSU Extension, county office finder** (https://msue.anr.msu.edu/outreach/county/ and https://canr.msu.edu/outreach/county/), SNIPPET.
   canr.msu.edu fetch returned an empty page; msue.anr.msu.edu was not fetched. Search results describe a "Find Your County Office" page covering all 83 counties, with per-county office addresses and phone numbers.
   County or map view: county-based office list (not a map, per snippets).
   Searchable by category: not applicable; this finds offices, not services. Extension program topics were not checked.
   Plain language: not verified.

## Answer: what would a new Michigan help finder add?

Honest answer: not much for a general statewide directory. 211 Michigan already covers statewide, has a claimed 27,000 programs, is searchable by category, and is multilingual, and MI Bridges routes to 211 for local listings. Michigan Legal Help covers legal topics. The food map covers West Michigan and the Upper Peninsula with filters. The voter and veterans lookups are official single-purpose tools.

What could be real, based only on what was read today:
- A narrow, curated set of listings for one community or population, with a verified-on date per listing. None of the tools above was seen to show per-listing verification dates. This was not checked on every site, so it is a gap in what was read, not a confirmed gap.
- A county-first view that combines categories on one page with a plain-language entry point. 211 is searchable by category, but no county or map view was seen on mi211.org. Whether 211 offers this in another form was not checked.
- Coverage that 211 lists weakly or not at all for a specific audience. This needs a separate check on 211's listings, which was not done.

Recommendation from this survey: a new finder adds value only if it is narrow (a population or a set of counties), verified, and links out to 211 and MI Bridges rather than duplicating them. A general statewide finder would largely repeat 211.

## Unreadable or partially read (for the lead)
- UNREADABLE (403 on WebFetch): michigan.gov/mibridges, michigan.gov/mdhhs, michigan.gov/sos/elections, michigan.gov/mva, michigan.gov/vso, mvic.sos.state.mi.us/Voter, michigan.gov/fooddistribution (not a real page).
- Empty page: canr.msu.edu root.
- Partially read: feedwm.org/findfood (first 100,000 of about 194,000 characters).
- Descriptions from search snippets only: MI Bridges, MDHHS, Secretary of State voter lookup, MVAA locator, MSU Extension county finder, national Feeding America locator, TEFAP page.
