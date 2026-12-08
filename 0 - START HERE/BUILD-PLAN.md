# Michigan Help Finder (Abdul El-Sayed pitch): build plan and hand-off

Prepared 2026-12-07 for Mr. Faraaz, so he can hand this project to another chat or a teammate. Nothing has been built yet. **Do not start building until Mr. Faraaz says go** and has answered the open decisions in section 3.

---

## 0. How to use this file (for the next chat or teammate)

1. Read all of this file. His own messages are in Appendix A, word for word.
2. Load these skills before planning: `efficient-frontier`, `stay-within-limits`, `resource-directory-qc` (the method for the directory), `superpowers:brainstorming`, then for design `design-taste-frontend` and `impeccable-skill`, plus the anti-vibecode scan in `~/Desktop/Projects/Websites/CLAUDE.md`. Use `humanizer:humanizer` on all copy. Run `superpowers:verification-before-completion` before handoff. Read `~/Desktop/Projects/PROJECT-PLAYBOOK.md` sections 3 and 5B.
3. Reuse from his past projects: the ACJ Legal Help Finder (`~/Desktop/Projects/ACJ Legal Help Finder`) for the data file, verification, QC summary and layout; the Shifa resources page (`~/Desktop/Projects/Shifa`) for the mental health listings (national ones too).
4. Address him as "Mr. Faraaz" in every reply.

---

## 1. Goal

**Main goal:** get Mr. Faraaz a paid job with Senator-elect Abdul El-Sayed's team. Constituent Services or Regional Outreach in Michigan is the best fit, with operations next.

**The pitch piece:** a full Michigan Help Finder.
- 100+ verified free resources, organised by his priority areas.
- Searchable list on the left. An interactive Michigan county map on the right that you can zoom and click.
- Built in his campaign brand, to the standard of a paid contract.
- Built as a free sample. Even if the campaign never uses it, Mr. Faraaz keeps it as a portfolio piece.

**Around it:**
- the Workable application;
- the Senate's resume collection;
- a direct message to his contact on the campaign;
- a video pitch of him talking to camera;
- possibly a small campaign game for the video hook (optional, see 3.4).

---

## 2. What we know (researched 2026-12-06)

| Fact | Source |
|---|---|
| He won the Aug 4, 2026 Democratic primary, a close race. | wbtv.com/2026/08/05/abdul-el-sayed-wins-close-michigan-democratic-senate-primary |
| He beat Mike Rogers on Nov 3, about 52 to 46 unofficial. AP called it Nov 4. | michiganpublic.org/2026-11-04/democrat-abdul-el-sayed-defeats-republican-mike-rogers-in-key-michigan-senate-race |
| He takes office Jan 3, 2027. His transition director is Brenda Abdelall. | Only partisan outlets confirmed the director, so verify before mentioning her. |
| The Workable "General Interest Application" says Senator-elect El-Sayed is building a team and mentions Washington, D.C. and Michigan. It lists no roles, pay or dates, and the hybrid detail is not confirmed. | apply.workable.com/abdul-for-u-dot-s-senate/j/A28B763AC5/ |
| The Senate runs a resume collection for senators-elect's offices. | employment.senate.gov/2026-senators-elect-resume-collection/ (not yet read: read it, then submit there too) |
| Issues as his site names them. Money Out of Politics: corporate money, gerrymandering, Supreme Court, filibuster, voting access, civil rights, immigration, environment and water, foreign policy. Money in Your Pocket: jobs and trade, tax billionaires, AI, data centers, housing and homelessness, education, farming. Medicare for All: VA, break up big healthcare, drug prices, public health, women's and LGBTQ+ health. | abdulforsenate.com/priorities/ (not yet read page by page; that is task P0.2) |
| His books are *Healing Politics* and *Medicare for All: A Citizen's Guide*. No 2026 book deal was found. | abdulforsenate.com/about/ |
| His podcast is *America Dissected* (Crooked Media). His newsletter is *The Incision* (abdulelsayed.com, not opened). | |
| tools4abdul is a Wiki.js site, "official Abdul for Senate volunteer wiki", volunteer-run. It covers canvass, Friendbank, phonebank, supporter housing, Slack and county chapters, volunteer resources and donations. Mr. Faraaz thinks volunteers built many of its tools with Claude. tools4abdul.com/cliposition/ is not yet read. | wiki.tools4abdul.com/en/home |
| His social media is mostly short video: TikTok parodies, creator Reels, music-video ads. Carousels are secondary. | mediaite.com (Love Island parody) |
| Brand colours and fonts are not yet captured, because Cloudflare blocked the fetch. | Task P0.3 |
| No public campaign role was found for "Mona" (he writes Dr. Mona Mawari; spelling unconfirmed). He knows her, and she reached out to him on Instagram and LinkedIn. The campaign has a Jewish outreach director, Lenore Goldman (JTA). | |

**His relevant experience** (his words, see Appendix A):
- Built the ACJ resource directory for AMCULT 305 under Roland Hwang, Melissa Borruff and clinical law professor Juliana Lee.
- Co-founded the Shifa Institute (9 chapters), which is reaching out to Dr. El-Sayed's wife about a collaboration.
- Student leader in Ann Arbor, content creator, AI voice agent business (Scarab).

He has two personal links to the campaign: Mona, and Shifa's local outreach connection. He knows neither well, but they may know him.

---

## 3. Decisions Mr. Faraaz must make before the build (with my recommendation)

1. **Branding and launch.** You asked for his full branding and a site that looks real.
   - *Recommendation:* build it in his brand for the pitch, but don't make it a public launch until his team approves.
     - Put a private preview URL on a non-official domain, with `noindex`.
     - Add a visible line: "Concept built by Shayan Faraz as a volunteer sample. Not affiliated with or endorsed by Abdul for U.S. Senate."
   - *Reason:* an unapproved site that looks official in a senator-elect's name can embarrass the office and cost you the job.
   - Also, a Senate office can't use campaign branding for official work. If the office adopts the tool, it gets an official re-skin.
2. **Never claim endorsement.** You asked for resources "he publicly endorses". The site may only say a listing is "related to his priority on X". It says "endorsed" only when a public source shows he endorsed that exact organisation, with the link stored.
3. **Free work for a federal office.** Federal offices generally can't accept volunteer services outside formal intern programs. Unpaid help is fine for the campaign committee.
   - Frame the finder as your *work sample*. If they want it maintained, that becomes a paid role or contract.
   - Not legal advice: confirm with the office if it comes up.
4. **The game** (a Flappy Bird-style "JD running away" game).
   - *Recommendation:* keep it out of the help finder. People of every party use a help tool, and partisan mockery inside it undercuts it. A Senate office also can't use partisan content.
   - If you want it for the video hook, make it a separate optional page or file after the finder is done, and workshop it with you first.
   - Please confirm who "JD Hubbybee" is (my guess: a nickname for JD Vance from his merch).
   - Use original art only: no Flappy Bird assets and no copied game look.
5. **"Trumpcare for All" materials** (graphics, Blender animations, a pitch site aimed at the President).
   - Not researched yet. I don't know what policy or campaign line this refers to, so research it first (task P0.5).
   - Until then it goes in the ideas backlog, below the finder.
6. **Size versus your own rules.** Your playbook caps a free sample at 10 listings and one day, and estimates a full ACJ-size directory at 60 to 90 hours.
   - You explicitly asked for 100+ listings and said time doesn't matter, so this plan follows that.
   - Noted once, as the playbook asks: this is a large free build for a job that isn't promised.
   - A middle path: ship v1 with about 100 verified listings in 8 to 10 categories, then add more only if the team responds.
7. **Domain.** You won't buy one. Use a free preview URL that doesn't name the hosting company in anything shown, and use a placeholder domain in the copy until decided.
8. **Languages.** The playbook default is English, Arabic and Urdu. For a Michigan-wide tool, English, Spanish and Arabic fit the state's readers better. Your call.
9. **Form fixes before you submit.**
   - "Years of relevant experience: 3-5" is pre-filled. Pick what is true.
   - "Why shouldn't we hire you": say plainly that you've never worked in a government office.
   - Describe your connection to Mona, not her title.

---

## 4. Phases

Rules for every phase:
- At most 3 parallel agents per wave.
- Check usage between waves (`stay-within-limits`).
- Agents are read-only researchers or reviewers unless a step says otherwise. Only one agent edits a given file.

### Phase 0: Research and redundancy audit (no build)

| ID | Task | Owner | Output |
|---|---|---|---|
| P0.1 | Read every page and tool on tools4abdul.com and its wiki, including /cliposition/. List each tool, what it does, who it's for, and whether AI built it. | Research agent | `notes/research/tools4abdul-inventory.md` |
| P0.2 | Read abdulforsenate.com/priorities/ and every sub-page. For each priority: the problem, what a Senate office can actually do, and 1 to 3 tool ideas. Rank by usefulness to his team times what Mr. Faraaz can ship. Drop anything P0.1 shows already exists. | Strategist agent ("chief of staff" lens), frontier model reviews | `notes/research/priorities-tool-ranking.md` |
| P0.3 | Capture the brand in a real browser (built-in browser or Claude in Chrome, since plain fetch is blocked by Cloudflare): computed hex colours, font families and weights, logo SVG or PNG, button and heading styles, photo style. Note where each came from. | Browser agent | `source/brand/` + `BRAND-NOTES.md` |
| P0.4 | Read the Senate resume collection page and the full Workable posting. Note deadlines, required fields and roles. | Research agent | `notes/research/application-requirements.md` |
| P0.5 | Find out what "Trumpcare for All" refers to (his line, a policy, a meme?), with sources. | Research agent | `notes/research/trumpcare.md` |
| P0.6 | Check whether a Michigan statewide help map like this already exists (211 Michigan, MDHHS, MI Bridges, Michigan Legal Help, food bank locators), so the finder adds something new: priority-area framing, county map, verified and plain language. | Research agent | `notes/research/existing-tools.md` |

**Stop for Mr. Faraaz:** show the ranking (P0.2), the redundancy findings (P0.1, P0.6) and the brand capture. He approves the categories and confirms that the finder is still the top build.

### Phase 1: Spec and design (no data yet)

**Layout** (his description):
- Header and hero with his logo.
- Below the hero, a split view: the directory list on the left (search, category filters, county filter, all listings visible from the top) and the Michigan map on the right.
- The map has all 83 counties and zooms. Clicking a county filters the list to that county plus statewide services, and the selected county is highlighted.
- On phones, the map collapses above the list as a county picker.

**Map data:** US Census TIGER/Cartographic Boundary county shapes (public domain), simplified to GeoJSON. Render with d3-geo or Leaflet, self-hosted with no external tile service, so nothing leaks and it works offline.

**Visual:**
- His real brand: logos that pop, a proper hero.
- Motion only where it helps, such as map transitions and the county highlight.
- He mentioned 3D animation. Allow at most one tasteful 3D or animated element in the hero, only if it passes the anti-vibecode scan. Avoid fade-in-on-scroll and other stacked animation.
- Run the 30-item scan and the two 20-item lists in playbook section 5E.

**Visual requirements, added 2026-12-07 from Mr. Faraaz's message (to build on Fable):**
- **Interactive Michigan map, election-night style:** a draggable, zoomable map of Michigan's shape, like the election-night maps. Click or tap a county to filter the list. Drag to pan, scroll or pinch to zoom, and a reset control. Keyboard-accessible, with each county reachable by Tab.
- **Bright, animated graphics:** bold, high-energy visuals with motion. This must still pass the anti-vibecode scan (section 5E) and the brand rules (section 0, step 2). Bright does not mean stacked or decorative. Confirm the brand palette from P0.3 before choosing colours.
- **Same capabilities as the ACJ and Shifa directories:** search, filters, the full list visible from the top, the highest-help listings first, one phone number per listing, the footer and Privacy/Terms pages, the data-file build (CSV, XLSX, PDF from `listings.json`), and the QC summary.
- **Open point:** the brief says "bright" and the anti-vibecode rules say no decorative motion. Propose one bright, brand-coloured hero plus a map with functional motion only. Mr. Faraaz to confirm.

**Readers:** working-class Michiganders, elders, first-time users. Use large type, plain category names, highest-help listings first, and one phone number per listing.

**Pages:** Home/finder, About this tool (sources and method), Privacy, Terms, 404. Add a game page only if decision 3.4 says yes.

**Stop for Mr. Faraaz:** show a static design mock of the home and finder. He strikes anything he doesn't want.

### Phase 2: Data (the bulk of the work)

**One data file:** `source/listings.json`. Fields: id, name, category, subcategory, counties served (or "statewide"), address, main phone, website, what they offer, cost, eligibility, languages, hours, `source` (exact URL read), `verified` (date), confidence ("confirmed on official site" / "call to check these details"), related priority, and an `endorsed_source` field that stays empty unless a public source proves he endorsed it.

**Categories** (to be confirmed after P0.2), each mapped to one of his three pillars:

| Category | Pillar | Example starting points (leads only, verify on each org's own site) |
|---|---|---|
| Food | Money in Your Pocket | Food Bank Council of Michigan member food banks, Gleaners, Forgotten Harvest, SNAP/MI Bridges |
| Housing and homelessness | Money in Your Pocket | MSHDA, county Continuum of Care lead agencies, Housing Assessment and Resource Agencies (HARAs) |
| Utilities, heat and water | Money in Your Pocket / Environment and water | MEAP, THAW, Detroit and Flint water affordability programs |
| Jobs and training | Money in Your Pocket | Michigan Works! agencies |
| Health care and coverage | Medicare for All | MDHHS Medicaid/Healthy Michigan Plan, HRSA community health centers, free clinics |
| Prescriptions and drug costs | Medicare for All | Manufacturer and nonprofit assistance programs, MI drug take-back |
| Mental health and crisis | Medicare for All / Public health | 988, Michigan crisis lines, community mental health agencies, and national listings from the Shifa directory |
| Women's, reproductive and LGBTQ+ health | Medicare for All | Title X clinics, local health departments, LGBTQ+ health centers |
| Veterans | Medicare for All (VA) | VA medical centers, Michigan Veterans Affairs Agency, county veteran service offices |
| Legal help and immigrants | Money Out of Politics (civil rights, immigration) | Michigan Legal Help, legal aid offices, reuse of verified ACJ listings re-checked today |
| Voting and civic access | Money Out of Politics | Michigan Secretary of State voter info, clerk lookup |
| Farmers | Money in Your Pocket (farming) | MSU Extension, Michigan Farm Bureau programs, USDA service centers |

Faith-based listings (Muslim, Christian, Jewish and others) can appear inside a category if they serve the public. Never make them a separate religious filter unless he asks.

**Research waves:** one research agent per category, 3 at a time.
- Sources: official sites, Google search, Reddit (only to discover leads, never as proof), 211 (lead only), government databases.
- Use his available tools (WebSearch, the browser, Apify if it is signed in and a run costs nothing he hasn't approved).
- Each agent returns candidates with exact source URLs.

**Verification** (resource-directory-qc stage 1):
- Split the list in halves. Two fact verifiers read every phone number, address, cost and eligibility detail on the organisation's own page.
- Drop anything that can't be confirmed and list it in `notes/qc/dropped.md`.
- Dedupe by name, phone and website.
- Then a fresh agent re-checks a sample plus all corrected entries (stage 2).

**Target:** 100+ confirmed listings, with every one of the 83 counties covered by at least statewide services, and the top 10 counties by population covered locally.

**Stop for Mr. Faraaz:** the listing count by category and county, plus the dropped list.

### Phase 3: Build

- Static site: HTML, CSS and vanilla JS, or a small Vite build. No backend and no forms that collect data.
- The site, CSV, XLSX and an optional printable PDF are all generated from `listings.json`.
- **Security:**
  - Render all data with `textContent` (never `innerHTML` from data).
  - Strict Content-Security-Policy, all libraries self-hosted (no CDNs), so no SRI headaches.
  - No trackers or analytics, `rel="noopener"` on external links, and `noindex` until approved.
  - Security reviewer agent pass, plus `/security-review`.
- Translations are done last and labelled as AI translations, with English controlling (decision 3.8).
- Footer: copyright, all rights reserved, last updated date, "Questions or suggestions", the non-affiliation line, and Privacy and Terms (flagged for attorney review).

### Phase 4: QC (resource-directory-qc stages 3 to 9)

These run in parallel, at most 3 per wave:
- proofreader and consistency checker;
- site tester (search, filters, map clicks on every county, counts, 375px and 1280px, light and dark, no console errors, link check, `tel:` digits);
- security reviewer.

Then:
- the 30-item scan and the two 20-item lists;
- `humanizer` on all copy;
- `verification-before-completion`;
- `notes/qc/QC-SUMMARY.md`.

### Phase 5: Pitch package (Marketing lead)

- **One-page "what I built" PDF:**
  - a screenshot and preview link;
  - listing count and method;
  - his past-projects list (playbook section 7);
  - how it could support the Michigan office's constituent services.
- **Message to Mona, in his voice:** short and informal. "Here's the application I sent, here's a tool I built, where can I be useful?" Draft only. **He sends it himself.**
- **Workable answers and the Senate resume collection entry:** built from his own words using `cover-letter-in-my-words` and `job-application`. Flag any line that isn't his.
- **Video pitch:** a script outline drawn from his words for him to record. Hook idea (his): "I even made a game for this job", only if decision 3.4 is yes.
- **Folders:** `~/Desktop/Projects/Ready to Send/SEND TO ABDUL TEAM/` and `Michigan Help Finder - UPLOAD THIS FOLDER`. End with a to-do list.

### Ideas backlog (after the finder, ranked in P0.2)

- A content system or short-video templates for his team (his social is video first).
- Clipping *America Dissected* and talks into written breakdowns or a newsletter digest. Flag the integrity concerns about AI-written official content.
- A small set of infographic carousels at the Uno Wallet quality bar, using his real assets.
- Trumpcare materials (after P0.5).
- The game (after decision 3.4).

---

## 5. Team roles (agents)

| Role | Model | Job |
|---|---|---|
| Project lead and final reviewer | Frontier (orchestrating chat) | Plan, decide, integrate, review, talk to Mr. Faraaz |
| Political strategist / chief-of-staff lens | Frontier or strong subagent | P0.2 ranking: what helps a new senator's office in its first 100 days |
| UX/UI design lead | Subagent with design skills | Phase 1 mock, brand application, map interaction |
| Category researchers (one per category) | Cheaper subagents | Phase 2 candidate lists with source URLs |
| Fact verifiers (2) + corrections re-checker | Cheaper subagents, read-only | Stage 1 and 2 verification |
| Builder | One subagent, sole editor of the site files | Phase 3 |
| Proofreader, site tester, security reviewer | Cheaper subagents, read-only | Phase 4 |
| Marketing lead | Subagent | Phase 5 pitch package and video script |

The briefs to adapt are in `~/.claude/skills/resource-directory-qc/agent-briefs.md`.

## 6. Folder layout

```
~/Desktop/Projects/Abdul Michigan Finder/
  0 - START HERE/        BUILD-PLAN.md (this file), later the to-do list
  1 - Share These/       one-pager, preview link, video script
  2 - Working Files (do not share)/
     source/             listings.json, brand/, michigan-counties.geojson
     site/               build
     notes/research/  notes/qc/
```

## 7. Rules that always apply (his standing rules)

- Plan, wait for approval, then build. After approval, change only what he names.
- Add nothing he didn't ask for, and show nothing that isn't built.
- Every listing is verified on the organisation's own site. Memory is not a source.
- Human copy: no em dashes, no slogans, no invented taglines or captions.
- He deploys and sends everything himself. Never deploy, post or email.
- Never name the hosting company.
- No logo design, certified translation or native-speaker review offered. Don't present a team.

---

## Appendix A: Mr. Faraaz's messages, verbatim

He dictates with Willow Voice, so expect slips. Known slips:
- "Al-Mudawwara Center" means Abdul for Senate.
- "Roland Huang" is Roland Hwang.
- "Dr. Abdullah Sayed" and "Abdul Al Sayyid" mean Abdul El-Sayed.
- "MLSA website" likely means the tools4abdul wiki.
- "English homework" likely means an assignment.
- "sex awareness campaign" is unclear; ask him.

### A1. The application form he pasted (Workable)

Abdul for U.S. Senate, General Interest Application, Hybrid, Washington DC / Detroit MI.

Fields:
- name, email, phone, address (Ann Arbor), resume, cover letter (optional);
- referred?, LinkedIn, location preference;
- government experience type (Capitol Hill / executive / campaign / state / local / other), detail your experience;
- years of relevant experience (shown as 3-5 years);
- Michigan ties, clearance and eligibility, clearance status;
- areas of interest (Legislation/Policy, Communications, Administrative/Operations, Constituent Services/Regional Outreach, Other);
- "What makes you interested in working for Dr. El Sayed?";
- "What policy issues matter to you most, and why?";
- "Why shouldn't we hire you?";
- references.

### A2. Links he gave

- https://abdulforsenate.com/
- https://abdulforsenate.com/about/
- https://abdulforsenate.com/priorities/
- https://apply.workable.com/abdul-for-u-dot-s-senate/j/A28B763AC5/apply/
- https://wiki.tools4abdul.com/en/home
- https://tools4abdul.com/cliposition/
- https://employment.senate.gov/2026-senators-elect-resume-collection/

### A3. First round of messages

> I'm applying for a general internship at Al-Mudawwara Center, and I really want to be extensive about the general application and sending it through. I want to describe my entire strategy here and what I'm hoping for. Ideally, I'm looking for a hybrid remote role where I can leverage my position through the Student Champion in Ann Arbor campus and work for Abdul in some sort of operational capacity.
>
> I'm a student leader, very involved. Student organization, shifa organization, but I'm also a content creator. Which I guess doesn't really have anything to do with this job, but it just shows the interest in legal stuff.
>
> I'm running the nonprofit. I have 9 chapters. We're even trying to reach out to Dr. Abdullah Sayed's wife right now for a potential collaboration through our organization

> I just completed my first English homework. I built the ACJ resource directory for my AMCULT 305 course under the supervision of Roland Huang, the state assistant attorney general, and Melissa Boruff, as well as clinical law professor Juliana Lee. I'm giving you a follow-up call to see if I can get you on the next one. I'm not being as much as possible with the top of the other. What I'm trying to do is qualify my position and why I think I would be great working with him in some operational capacity in Michigan, either organizing on his behalf or helping with social media.
>
> I want you to create a brand, and not even a brand kit. I'm giving you the Wiki tools for the MLSA website that they put together, which is showcasing different things that he has. Like for his campaign, people, obviously campaigning is over right now in his situation, but great job for yourself. It works very closely with Abdul.
>
> What he does is he works as a manager and he can go faster with it. I know this for a fact because I know him locally in my community, but I've also seen him in videos very close with the city. Also someone that knows me through the shifa Institute locally, who's the awesome outreach director for his campaign.

> dr mona mawari, She reached out to me and followed me on Instagram, and she also initiated contact by creating a relationship with us on LinkedIn. Outside of doing the general interest application, I'm going to submit it after whatever we develop, and then I'm also going to send it to her directly. I'm going to tell her, "Hey, look, this was the application I sent, and I need you also to reach out and tell me where I can be useful to you in the campaign effort." She's working on the sex awareness campaign, which is a mission she wanted. I think that about the friends I'm asking. Right now, it's a voluntary capacity that she's working on, but I want to work a job working on this campaign.
>
> If I'm able to do anything from a marketing perspective, like making informational carousels using these brand-new tools for their team's little Instagram page, if I can help make a website directory, the same way that our website directory for ACJ, I think that would be great too. I think, matter of fact, I think I would want you to put together an action plan for a full-blown directory for any resources that he publicly endorses, educational resources, showcasing his books. Maybe not his books, but let's say the panel and that.
>
> But I want to be very impressive. I want to do all of it voluntarily. Full resources and media stuff that he fully endorses, copy the branding for his website and all sorts of stuff.
>
> If you're able to copy all the branding for his website and create a complimentary website, if you're watching this, just to show my interest and also show my passion for the website. You can get it when it's publicly launched. It's like a real website that's being launched. Also, as a way for me to distinguish myself as a candidate and show that I'm able to make actionable tools, I think even showcasing my project portfolio all the way with AI voice agents and stuff is great too. But outside of that, I'd wanna deploy real tools that are useful.

> I think even for that, if I'm able to make a resource directory for him, where we take all of the resources he's approved, maybe for free and whatnot, anything to help everyday working-class people. I know resource directories are only so useful, but maybe even just showing food banks in Michigan, showing I don't know, free mental health resources, social services, maybe finding certain categories, very niche categories, and helping people in every county. I think that would be amazing, especially if we made it into a fully sophisticated project.
>
> We can spend however long we need to make it fully thought out and sophisticated, using his branding completely, showing a map of Michigan and allowing people to interact with it like a user interface. Finding resources for whatever the category issue is, especially as those resources relate to his main campaign issues to alleviate issues that people might be experiencing, whether it's food insecurity, whether it's reproductive freedom, whether it's finding whatever it is, whatever they need to find. Making a really cool directory like that with a visual Michigan map would be really cool. I think we could do something like that. Again, though, it would really just depend on what's away for me to stand out and make an actionable resource that his campaign can look at and be like, "Yeah, we need this guy on our team."
>
> From an AI operational right? I'm just trying to make resources that can be useful for the campaign and whatnot, and I think it'd be really cool for my resume as well.

> I won't buy it or anything. I just want it for this so they can see it. Once I do that, my marketing campaign can make it really cool.
>
> I'm thinking if we make some example carousel history of this as one thing, and then we can take that. Maybe we can take this website, create it, give it a visual. First, we need to go on about it and what the needs are. I'm not going to show right now. I want a social media agency to create videos and everything like that.
>
> But there's really not a carousel swiping feed post. I think, politically speaking, those posts aren't really that effective anyway. Who knows when you guys make the right move?

> I only say that because the video graphics have been the main social media strategy. If you look across the board at what people have been doing, but it's also something I can technically do. I know that swiping carousel posts for infographics can be important, and I can develop a content system for their team and showcase it for them.
>
> Again, I want everything that I do for this general application to be so sophisticated because I need to make up for my lack of experience. I need to be in a paid role of some sort, so I just wanna work for the campaign. Whatever I can do to create those resources in public resources and visualizers and whatever it is, again, completely AI generated.
>
> Again, it needs to be fully amazing quality. Even with the carousel post you've made, the UNO wallet one that you made was phenomenal because of the assets that they had on their website. Objectively, from a quality standpoint, if you analyze that post, you will see how amazing it was.
>
> I need that level of visual engagement and quality for the Abdul for Senate. It cannot feel choppy. It cannot feel artificial intelligence. A lot of that's gonna depend on the assets I get access to, but if I'm gonna make a content engine for them as a separate thing, that would be amazing. I would love to do that for them, especially if I'm getting paid for any of these things.
>
> Right? I can commission off a resource directory or whatever is to get a job. Think that would be amazing. But again, we need to see the priorities of what are the things I can make for him? Be very creative. Your approach here of what I can do for his campaign.
>
> He has a book deal he just signed, right, maybe even promoting his books. Maybe taking his books and putting them into content form. I'm not sure what his priority set might be. Maybe it's taking scraping the entire Internet for podcast clips of his, clipping it, maybe not in the social media sense. Maybe we can even do clipping for him. Who knows?
>
> Clip forming is one thing, but even outside of that, turning it into written posts and doing breakdowns in PDFs or maybe even a newsletter. If I can fully automate a newsletter in collaboration with a writer and just consolidate all the information, I know for integrity's sake, he might not wanna use artificial intelligence like that. But from an operational standpoint, where can I be useful?

> Again, this whole point is for me to be useful for the team. I'm looking at her page by the way, Dr. Mona Mawari, and she's posting about everything all across different topics.

> I'm looking at the Muslim page that she's involved in. There are a lot of things going on here, even outside of his campaign. I don't know. Let's do a full deep research and everything. Don't build out anything.

### A4. Second round (the full build request)

> Great. Disregard any of those messages I said about you not being extensive or whatever. Now is the part where I need you to go all in on creating a Michigan finder tool. It's gonna be branded with Abdul for Senate Planning, and I want you to make it as if it's a free, fully fledged project with 100+ listings in the whole thing.
>
> I want you to be as extensive as you possibly can. Scraping every single free database that there is in Michigan that he's ever interacted with, that he's ever endorsed publicly on the Internet. Use all the API keys, the research keys, and the YouTube trending search. Anything to scrape the Internet that you've ever seen, Reddit, Google search, whatever it is, anything that you have on my computer, any skills that I have for Claude, you can load Efficient Frontier as well. I need you to load in those skills.
>
> Use the website I just gave you, the wiki for Abdul, because if you go throughout the website and click around on every single page of the website, it will give you all his brand kits, all his branding colors, all of his branding roles, and everything. I want you to take that. The way I'm imagining this is literally a website like the ACJ directory or the shifa directory, where it's on the main part of the screen on the left side. On the right side, we have a visual map of the state of Michigan that you can zoom into, and you can click on different parts of Michigan. It'll show you different counties and different areas.
>
> I think I want research tools for everything, every possible area, like social services, food insecurity services. I want you to have multiple sub-agents for each individual category. Scraping everything possible. I don't care how long it takes. I don't care how many hours it takes to render.
>
> Use the skills that you have across all of my projects. Luckily, I've done enough projects at this point to where you know what you would need to do. Go extensively across ACJ, all of the same roles. Be as objective as you can. Be thorough as hell. Be as professional as possible.
>
> Build this project out as if you were properly contracted, money-wise to build this sort of project. I wanna make this as my pitch for working for his campaign and working like a job, as one example of a free resource that I've made. I'll probably even make a video pitch of me talking to the camera and saying that I wanna work for him.
>
> Make sure it follows the branding rules. Make sure it's efficient. Make sure there are no bugs in the website, and make sure the website isn't compromised from a safety perspective. Make sure it works 100%.
>
> I think also it'd be funny if you made a separate arcade game in the website, like a Flappy Birds sort of thing, but with this campaign. Maybe you don't. Or maybe we could. I don't know. Maybe a JD Vance, JD Hubbybee sort of thing. We don't necessarily have to, though he has merch where he's trolling. I think it'd be funny.
>
> I think it might even be funny for a video. I can use that in the video hook and be like, "I even made a Flappy Bird JD Hubbybee running away game for this job." Something like that. Maybe we can workshop that part after the fact, some interactive fun game for his campaign, like a video game sort of thing.
>
> But regardless, fully make the resource directory. Fully make it interactive. I want you to fully flush it out with visual aspects, like 3D animations within the website if you need to. Again, just to make it as solid as possible.
>
> I want the website to be very interactive with proper hero designs and everything. Of course, it'll be a static website, but I need the logos to pop. I need it to be fully professional. I need there to be the proper bubbles. Get rid of any vibe-coded aspects. Make it fully professional.
>
> Build a full action plan. Spend multiple time with your agents. Assign different agents with different personalities and different roles to make this a proper website.
>
> Have a marketing lead, a project management lead, a UI/UX design lead. Again, you need to use all of the different skills that I've had up until this point to develop these tools. I want this to be my best tool yet in terms of quality.

> I'm doing some more research, and I'm looking at the tools for Abdul's website. It looks like someone already leveraged Claude to make this. It says it was made by volunteers, this website. I think that someone already did it with Claude.
>
> It shows that he already has people working with him on his team, thinking in the same mindset. This is a fully AI-built-out campaign stuff. A lot of these tools are built by artificial intelligence, from what I can tell.
>
> Thinking in that same vein, especially now that he's already been a senator elect, think of some ways I can be as useful and as close to him as possible. Again, I have two people that are personally connected to his campaign and have more official positions, but I don't really know them personally at all. That's another thing to consider. They might know me, though, which is good.

> I think even another thing, like on the whole Trumpcare that's happening right now, maybe making a Trumpcare for all, more graphics or video animations using Blender and all of the images that are out there right now, or even making a resource, like a pitch to Donald Trump, a website showing Trumpcare for all and the benefits of it. Again, maybe having more visualizations that are relevant about Trumpcare. Thinking in that same vein, the reason why Abdul Al Sayyid did so well with that Trumpcare for all is he played directly into President Trump's ego. The president doesn't really care about the policy itself. I think in that case, he cares more about his image and whatnot.
>
> From a political strategy, thinking of the different ways you can appeal to the president and creating materials like so. I don't know. I'm just spouting ideas right now, but I need you to think fully like a political activist. I need you to have that skill in your brain.
>
> Being a super genius, you are someone who's gonna help me guarantee a position and a job in the most efficient way possible without wasting my time. Creating tools that are tangible that this team would actually use, and most importantly, you're gonna scour the Internet and find everything to make sure that whatever tools you create are things that haven't already been created. It's also really important that we're not redundant here and that my ingenuity is for nothing.

> I wanna emphasize for the action plan, by the way. It's a very extensive project that I have in mind. I want you to have multiple issue areas, like social services, food services, mental health resources. If you need to pull a lot of the mental health resources from the shifa Institute website as well, right? Not necessarily just Muslim ones, but a lot of the national ones. You can do that too. If you wanna add Muslim ones or other religious ones, all across the board, you can do that too.
>
> But I want this to be 100+ resources and tangible things you can do too. Not just some bullshit. A lot of times when you recommend resources, it's not fully useful, but if it's food banks, free places, having them fully verified on the website, following all the skills that we have in our current resource directories, to ensure that nothing is duplicated, to ensure that everything is spelled correctly, to ensure nothing looks Vibe-coded, to ensure that everything is written correctly. I think that would be really cool. Even worst-case scenario, if I don't use this for his campaign, having it built out in general, I think would be really cool.

> https://abdulforsenate.com/priorities/ If you click through this website, especially considering he's already been voted in, look through every single one of his priorities one by one. Think of creative solutions as if you were in his chief of staff and an expert political strategist. I'm like tools we can make to solve all his problems. Let's rank those in order of priority, highest utility and then go from there.

He then said: "You're not actually gonna do anything yet until I tell you to go."
