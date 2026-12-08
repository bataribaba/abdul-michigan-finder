# Application requirements: research notes

Research only. Nothing was submitted, filled in or created on any website. Read on 2026-12-07.

## 1. Job posting

URL: https://apply.workable.com/abdul-for-u-dot-s-senate/j/A28B763AC5/

**Status: could not read the posting body.** The page is a script-rendered Workable app. Two fetch methods (WebFetch, then curl with a browser user agent) returned only the HTML head. Recovered from the head:

- Page title and og:title: "General Interest Application - Abdul for U.S. Senate"
- Meta description (truncated by the site): "As Senator-elect El-Sayed prepares to serve the people of Michigan in Washington, D.C. and across our state, he's building a team that shares his commitment to getting money out of politics, putting money back in pockets, and passing Medicare for All.W..."
- Canonical URL: https://apply.workable.com/abdul-for-u-dot-s-senate/j/A28B763AC5
- Job id in page meta: 6253661
- Workable page meta: `robots` is set to "none"

Not found in the head, so not recorded: job title beyond the page title, location, hybrid or remote status, listed roles, pay, start date, deadline, form field labels, publish or update date.

Interpretation: the posting is titled as a general interest application, not a specific role. Whether it names a role, location or deadline is unknown until the body can be read in a browser.

## 2. Senate resume collection

URL: https://employment.senate.gov/2026-senators-elect-resume-collection/ (read)

- **What it is:** "The Senate Employment Office is accepting resumes on behalf of all new Senators-elect." The page says this collection "is independent of the annual resume bank."
- **Who runs it:** Senate Employment Office. Contact: employmentinfo@saa.senate.gov, 202.224.9167 (TTY: 202.224.4215).
- **Deadline:** "This resume collection is independent of the annual resume bank and is open now through January 3, 2027."
- **Eligibility:** "Applicants must be available for career employment by January 2027." The page also says: "New offices may advertise internships in the spring of 2027."
- **What a candidate submits:** a single application with a resume and a questionnaire about job preferences. "Please review your responses in the questionnaire since all submissions are final."
- **Rules on office use:** the page does not say how senators-elect offices use the collection or review submissions.
- **Published or updated date:** none shown on the page.

## 3. Linked pages

- https://sen.gov/8647N: 301 redirect to https://senate.webex.com/webappng/sites/senate/webinar/webinarSeries/register/ed23b6ae28e743248946ffc7227c3ae5. The Webex page returned only the title "WebEx Enterprise Site." No content, dates or rules. The page is linked from the collection page as a webinar or workshop registration. Not read in full.
- https://apply.workable.com/... and the Senate application portal (https://oampluspublic.senate.gov/public/login/b1559766-6cb5-4d00-8ef4-bfc921d7bee0): listed on the collection page as the place to submit. Not opened, because it is a sign-in page and the task is research only.

## 4. Deadlines

- Senate collection: "open now through January 3, 2027" (employment.senate.gov, collection page).
- Job posting: none stated in the readable text (body not read).

## 5. Could not read

- https://apply.workable.com/abdul-for-u-dot-s-senate/j/A28B763AC5/ (WebFetch and curl both returned only the head)
- https://senate.webex.com/webappng/sites/senate/webinar/webinarSeries/register/ed23b6ae28e743248946ffc7227c3ae5 (title only)
- https://oampluspublic.senate.gov/public/login/b1559766-6cb5-4d00-8ef4-bfc921d7bee0 (not opened, sign-in)

## 6. Open questions

- The Workable posting body needs a browser read (Playwright or a logged-in view) to get role, location, pay, dates and form field labels.
- Whether the posting's "General Interest Application" is the same process as the Senate collection is not stated in anything read. Check the posting body before assuming the two are linked.

## Addendum: job posting read in the built-in browser (Mr. Faraaz's session, read-only)

Source: https://apply.workable.com/abdul-for-u-dot-s-senate/j/A28B763AC5/ (title: "General Interest Application - Abdul for U.S. Senate"). Read by the browser; nothing submitted.

Exact description text:
> As Senator-elect El-Sayed prepares to serve the people of Michigan in Washington, D.C. and across our state, he's building a team that shares his commitment to getting money out of politics, putting money back in pockets, and passing Medicare for All.
>
> We're hiring in Washington, D.C. and Michigan across legislation and policy, communications, administration and operations, and constituent services and regional outreach. Applicants from Capitol Hill, the executive branch, campaigns, and state or local government are welcome.
>
> Please complete the form below to be considered for a role on the Senator-elect's team. Tell us about your experience, the areas where you'd like to contribute, and what draws you to this work.

Stated: no single role, no pay, no start date, no application deadline on the page. Button: "Apply for this job". Form field list was not read in this pass (requires opening the form, which is not done without your go).
