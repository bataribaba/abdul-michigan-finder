# Recheck health (2026-12-08)

## Changes
- Center for Family Health | office_only | False -> True | counties from office address, no service area stated
- Central City Health | office_only | False -> True | counties from office address, no service area stated
- Cass Family Clinic | hours | 'Medical: Mon to Thu 8 AM to 7 PM, Fri 8 AM to 5 PM, Sat 9 AM to 1 PM' -> '' | hours not readable on site (hours page blank)
- Center for Family Health | hours | 'Downtown site 8:00 AM to 8:00 PM' -> 'Downtown site: Mon to Thu 8:00 AM to 8:00 PM; Fri 8:00 AM to 5:00 PM' | locations page
- East Jordan Family Health Center | hours | 'Mon to Fri 8:00 AM to 6:00 PM' -> 'Mon to Fri 8:00 AM to 6:00 PM; Sat 9:00 AM to 1:00 PM' | ejfhc.org home page
- Cherry Health | offer | 'Medical, dental, vision, behavioral health and pharmacy care at more than 20 Michigan locations. A Sliding Fee Program lowers costs for people with low income or no insurance.' -> 'Medical, dental, vision, behavioral health and pharmacy care at Cherry Health locations. A Sliding Fee Program lowers costs for people with low income or no insurance.' | 
- Cherry Health | eligibility | 'Accepting new patients' -> '' | "Accepting new patients" not found
- Hamilton Community Health Network | cost | 'Sliding fee scale based on income (not a free clinic)' -> 'Sliding fee scale based on income and family size; fees start at $10 for medical services' | removed unstated "(not a free clinic)"
- Hamilton Community Health Network | hours | 'Clinic hours vary by site' -> 'Mon to Fri 8:30 AM to 5:30 PM' | page footer
- Hamilton Community Health Network | offer | "Primary care, dental, women's health, mental health, pharmacy and vision services at 11 locations. A sliding fee scale based on income is offered, and staff help with insurance enrollment." -> "Primary care, dental, women's health, mental health, pharmacy and vision services, with help enrolling in insurance. A sliding fee scale based on income is offered." | "11 locations" not confirmed
- Hackley Community Care | phone | '231-737-1335' -> '231-733-6750' | 231-737-1335 is the After Hours/NowCare number; 733-6750 is for new medical and mental health patients
- Hackley Community Care | phone_label | 'Main line' -> 'New patients, medical and mental health' | 
- Hackley Community Care | notes | 'Site says it serves Muskegon County residents and surrounding areas. Walk-in site: 2700 Baker Street, Muskegon Heights. Sliding fee not stated on pages read.' -> 'Site says it serves Muskegon County residents and surrounding areas. Walk-in site: 2700 Baker Street, Muskegon Heights. Sliding fee not stated on pages read, cost left empty. After hours and NowCare line: 231-737-1335. Home page notes all sites closed 12:30 to 1:30 PM Thu Dec 10.' | item 12
- Genesee Community Health Center | hours | 'Mon, Tue, Thu 8:00 AM to 4:30 PM; Wed, Fri 7:30 AM to 4:30 PM' -> 'Flint site: Mon, Tue, Thu 8:00 AM to 4:30 PM; Wed, Fri 7:30 AM to 4:30 PM' | locations page
- MyCare Health Center | phone | '586.619.9986' -> '586-619-9986' | format; administrative office line
- MyCare Health Center | phone_label | 'Main line' -> 'Administrative office' | 
- MyCare Health Center | hours | '' -> 'Mon to Fri 8:00 AM to 5:00 PM (phone line)' | 
- SHIP | notes | confirmed 1-800-803-7174 printed on SHIP page for SHIP (item 11)
- Michigan WIC (Women, Infants and Children) | notes | 'Phone read on the MDHHS hotlines page; the WIC page itself shows no phone. Eligibility and cost not read on the pages fetched.' -> 'Phone read on the MDHHS hotlines page, which lists "WIC - Women, Infants & Children 1-800-225-5942"; the WIC page itself shows no phone. Eligibility and cost not read.' | item 10
- Trans Lifeline | hours | '' -> 'Hotline paused Tuesday Dec 8 to Friday Dec 11, 2026. Regular hours resume Monday Dec 14.' | translifeline.org read today
- Trans Lifeline | notes | 'Page says the hotline is paused from Tuesday Dec 8 to Friday Dec 11 and resumes Monday Dec 14. After that it should be taking calls again. Cost and hours not read.' -> 'Home page: hotline paused Tue Dec 8 to Fri Dec 11 for an org retreat, regular hours resume Mon Dec 14. Phone (877) 565-8860 shown as USA. Remove the pause text from hours after Dec 14.' | 
- The Trevor Project | notes | 'Page says confidential and 100% free. TTY: 1-866-803-3699.' -> 'Page: "from anywhere in the U.S" by text, chat or phone, 24/7/365, nationwide, 100% free and confidential. TTY: 1-866-803-3699.' | item 9
- Grand Rapids Pride Center | offer | 'Support groups, drop-in health services, referrals to affirming providers and short-term counseling with a staff therapist. Free one-session letters for gender affirming care are offered.' -> 'Support groups, drop-in health services and a Health Equity Program for LGBTQ+ people in Grand Rapids.' | item 13
- Grand Rapids Pride Center | level | 'confirmed' -> 'call' | browser bot check; partial read
- Grand Rapids Pride Center | notes | 'The Therapy Assistance Program is paused from May 25 until further notice because funding ran out; the page says referrals, the letter program and short-term counseling continue (ext. 105). No service area stated; counties set from office address.' -> "Therapy Assistance Program reported paused by stage 1; page not fully readable (bot check), so no therapy, counseling or letters are offered. Phone (616) 458-3511 read under Let's Connect. Counties from office address. Call to confirm services." | item 13
- Corktown Health | hours | 'Hazel Park site Mon to Fri 8:30 AM to 5:00 PM' -> 'Mon to Fri 8:30 AM to 5:00 PM' | home page

## Confirmed, no change
Medicaid (hotlines page 1-800-642-3195, Michigan calls only), SHIP phone, Advantage Health, Bay Mills, Cass, East Jordan phone, Central City, Care Free, Traverse Health, Packard, Thunder Bay, Honor, Community First, Grace, Alcona, MIHP, BC3NP, Family Planning, WIC, Corktown, Ruth Ellis, Affirmations, Equality Michigan, VOICES4, National DV Hotline, Trevor, Trans Lifeline.

## Could not read
grpride.org (bot check, not bypassed; partial read via WebFetch). Cass hours page rendered blank.
