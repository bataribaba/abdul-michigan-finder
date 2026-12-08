# Stage 2 recheck: jobs-veterans (2026-12-08)

## Changes
- GST Michigan Works!, phone: "989-635-3561" -> "1-800-285-9675" (page lists two admin offices, no single main number; toll-free is in footer). gstmiworks.org/job-seekers/gst-locations/
- GST Michigan Works!, phone_label: "Administrative office, Marlette" -> "Toll-free Michigan Works! line (TTY 711)". same page
- GST Michigan Works!, address: "3270 Wilson St., Marlette, MI 48453" -> "" (admin office, seven service centers). same page
- GST Michigan Works!, notes: Sandusky outage notice kept in notes only (still shown on home and locations pages today); change explained.
- Michigan Works! Region 7B, hours: "Monday to Friday, 8 a.m. to 5 p.m." -> add ", closed noon to 1 p.m." michworks4u.org footer says closed noon to 1 p.m. for lunch
- Northwest Michigan Works!, offer: "American Job Centers in ..." -> "Career Connection centers in ..." (site names them Career Connection). networksnorthwest.org
- Great Lakes Bay Michigan Works!, notes: Midland address described as service center (agency contact page lists 1409 Washington as a service center). michiganworks.com/contact/
- Veterans Crisis Line, phone_label: "Dial 988 then press 1" -> "Dial 988 then press 1, or text 838255". veteranscrisisline.net
- Veterans Crisis Line, eligibility: "" -> "Veterans, service members, National Guard and Reserve members, and those who support them; VA benefits or health care enrollment not required". same page
- Both files: rechecked_on 2026-12-08 added.

## Confirmed, no change
Veterans: MVAA Veteran Resource Service Center (1-800-642-4838, M-F 8 to 4:50 on michigan.gov/mvaa; statewide as state agency), VA Ann Arbor, Detroit, Battle Creek, Saginaw, Oscar G. Johnson (phones and addresses on va.gov), Vet Centers Dearborn 313-277-1428, Detroit 313-822-1141, Grand Rapids 616-285-5795, Macomb 586-412-0107, Pontiac 248-874-1015, Traverse City 231-935-0051, Great Lakes Bay 989-321-4650, Escanaba 906-233-0244 (all read on each va.gov page, hours Mon-Fri 8:00 to 4:30, "no cost"; addresses match). VCL digits match mental-health-a.json (988 then press 1, text 838255, 24/7, free).
Jobs: toll-free 1-800-285-9675 confirmed on own site for Great Lakes Bay, Berrien/Cass/Van Buren, Northeast, Region 7B, Southeast, Southwest, SEMCA, West Michigan Works!, GST (footer). Counties for all agencies match the michigan.gov Talent Fund key contacts page (UP lists none there; 15 UP counties from upmichiganworks.org contact page offices). Also confirmed: Capital Area, DESC, West Central, Northwest, Oakland, UIA, MRS, Pure Michigan Talent Connect, Michigan Reconnect.
Left at level "call": Find a Veteran Service Officer (county search shows "{count} locations found / No Results" and a search outage message), Macomb/St. Clair (no main number on msc-mw.org, only four career center numbers).

## Could not read / not confirmed
- MVAA VSO finder results (search not working in static fetch).
- msc-mw.org administrative phone and address (only on Association page).
- Browser tool could not open michigan.gov; read through curl with browser user agent instead.
