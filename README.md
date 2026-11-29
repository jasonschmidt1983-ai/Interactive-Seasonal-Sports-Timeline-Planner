# Good Sports Australian Sporting Season Intelligence Wheel

A standalone, responsive planning tool for Good Sports coordinators. It helps coordinators understand broad community-sport rhythms, identify useful engagement windows and align support with the realities of club volunteers.

## What it does

- **Annual season wheel:** explore 37 community sporting codes across five indicative phases: pre-season, mid-season, finals, post-season and off-season.
- **Sport-specific context:** read notes about variations between formats, age groups, local associations and competition pathways.
- **Good Sports engagement guide:** see suggested coordinator opportunities and approaches for the selected sporting phase.
- **Behaviour-change-informed recommendations:** the coordinator guidance uses COM-B (capability, opportunity and motivation) to help identify what may make a desired club practice easier or harder. It translates that diagnosis into small, practical support options rather than displaying theory as a score.
- **Healthier partnerships in sport:** a practical, solution-focused conversation framework helps coordinators acknowledge clubs’ funding needs, start with values alignment, explore partnership options and plan realistic next steps. It includes preferred language, a discussion sequence for gambling, alcohol and unhealthy food and drinks, a child-exposure lens, and checks for brand activation and member data access.
- **Healthy Persuasions message builder:** a topic-selectable guide applies the four supplied principles (externalise the problem, lead with values, stay with the positive story, create something good) and a Vision–Barrier–Action structure. Example messages cover healthy club environments, alcohol, healthy food environments and children’s exposure to marketing. The suggested seasonal angle changes with the selected phase and references the selected sport where relevant.
- **Contextual engagement action plan:** the coordinator guide now identifies the likely club roles to approach, why the timing matters, an opening question, a practical Good Sports offer and a suggested follow-up. The plan adapts to the selected sport (or cross-code view), current phase and selected message topic. It reminds coordinators to confirm local calendars and club capacity.
- **NSW directory tools:** search council names and their verified sport/grant pathways together, filter councils and inclusive club pathways by planning region, see live result counts and export the filtered records to CSV for coordinator follow-up.
- **Regional planning lens:** select an Australian state or territory to surface local planning checks. ACT and NSW have source-linked season guidance; NSW also includes individually researched pathways for all 128 councils, covering grants, sponsorship, community support, sportsground access, facilities and grant discovery.
- **Compare sporting codes:** select multiple codes and compare their indicative phases for the selected month.
- **Campaign and resource alignment:** use the existing month-by-month campaign calendar, Good Sports connections, lead-time prompts and official resource links.
- **Coordinator reporting:** export the annual sport/month matrix as CSV or print/save a planning report.
- **Customise the wheel:** adjust phase labels, colours and filter visibility. Preferences are saved in the browser.

## Data quality and limitations

The Australian Sports Commission's Australian Sports Directory is used as a reference for the breadth of recognised sports and national sporting bodies. The expanded catalogue is a starting point, not a complete list of every community sport or local discipline.

Season spans are **indicative planning patterns**, not official competition dates or a verified measure of club capacity. Sporting calendars vary by state, association, age group, competition format, local facility and year. A sport shown as year-round may still have local registration, pennant, event or volunteer peaks.

Regional data is being built progressively:
- **ACT:** ACT Government sportsground allocation seasons and natural-turf maintenance shutdown periods are linked in the interface. These describe ground access, not every sport's competition dates.
- **NSW:** NSW Government guidance describes common winter and summer patterns and confirms that local associations determine competition dates, times and venues. A separate council intelligence dataset now contains 128 of 128 NSW council records, each with an individually checked official pathway. These are not all open grants: records distinguish active and closed rounds, annual programmes, facilities and bookings, grant discovery tools, external funding and cases where no dedicated local sport grant was identified. Council pathway research does not replace club-level eligibility checks or local association fixture research.
- **Other jurisdictions:** use the regional notes as prompts only until state-specific official sources and local association data are added.

Before scheduling outreach, coordinators should confirm dates and local conditions with the relevant state sporting organisation, local association, council or club. The engagement guide is a conversation aid; it should not be used to assume a club or volunteer is available.

Campaign dates and statuses should be checked with the named organiser. Items marked provisional, seasonal, TBC or requiring research must not be presented as confirmed.

## Behaviour change and healthier partnerships

The contextual engagement action plan links the selected season phase and messaging topic to likely club contacts, a suggested opening question, a practical Good Sports offer and a follow-up step. It is a planning aid, not a claim about the structure or readiness of any individual club. Coordinators should confirm who holds each role and ask clubs what support they want.

The Healthy Persuasions layer is based on the user-supplied summary of the *Healthy Persuasions Message Guide*. It applies four practical rules: externalise problems rather than blame individuals; lead with values such as fairness, honesty and protecting others; avoid repeating opposition narratives; and describe positive goals and higher standards rather than bans or restrictions. The message builder uses a Vision–Barrier–Action structure and provides selectable example messages for general club environments, alcohol, healthy food environments and children’s exposure to marketing. Its seasonal prompt adapts to the current phase. Topic-specific claims and language should be checked against ADF-approved policy positions before external publication.

The coordinator guidance uses the COM-B model as a practical behaviour diagnosis: capability, opportunity and motivation interact to influence behaviour. The interface asks coordinators to consider whether the club has the knowledge and skills, practical conditions and motivation needed to take a step. This is informed by the Behaviour Change Wheel literature; it does not claim to diagnose a club without speaking with its people.

The healthier-partnership conversation framework now incorporates the findings and recommendations supplied for this project from the *Healthier Partnerships in Sport Message Guide* by Kate May and Mark Chenery. The implementation is designed around the supplied summary: acknowledge clubs’ financial realities; lead with values alignment; frame the task as finding sustainable funding; use solution-focused, non-judgemental language; discuss gambling, alcohol and unhealthy food and drinks in that sequence; and, when discussing harms, focus on children’s exposure to marketing. It also prompts coordinators to explore alternative partner pathways and check brand activation and member-data access.

This is a practical translation of the user-supplied summary, not a reproduction or independent verification of the full guide. The Common Cause guide page is access-controlled. Public background material is linked from VicHealth and Common Cause.

## Sources

- Australian Sports Commission, [Australian Sports Directory](https://www.ausport.gov.au/australian_sports_directory).
- NSW Government, [Recognised State Sporting Organisations and community sport seasons](https://www.nsw.gov.au/sport-and-recreation/running-your-club-or-organisation/recognised-sso-nsw).
- ACT Government, [Sportsground booking and information](https://actsportsgrounds.act.gov.au/information/booking-and-information).
- Michie, van Stralen and West (2011), [The Behaviour Change Wheel: a new method for characterising and designing behaviour change interventions](https://pmc.ncbi.nlm.nih.gov/articles/3096582/).
- VicHealth, [Healthier Partnerships in Sport](https://www.vichealth.vic.gov.au/research-impact/research-at-vichealth/research-highlights/healthier-partnerships-in-sport).
- Kate May and Mark Chenery, *Healthier Partnerships in Sport Message Guide* (messaging principles implemented from the user-supplied summary); [Common Cause guide access page](https://www.commoncause.com.au/healthier-partnerships-in-sport-message-guide) (access-controlled).

## Run locally

Open `index.html` in a modern web browser. The data file `data/coordinator-intelligence.js` is loaded locally alongside it. No build step or server is required.

## Development priorities

1. Validate sporting season data with state sporting organisations, local associations and councils.
2. Add region-specific phase variations where authoritative data supports them.
3. Expand the sport catalogue and map disciplines separately where their calendars differ.
4. Improve Good Sports recommendations through testing with coordinators and clubs.
5. Add campaign and resource dates with source, owner, lead time and verification status.
6. Continue improving exports and coordinator planning reports.

## Current scope

The tool supports coordinator planning and conversations. It is not a club-management system, a live competition fixture service or a definitive national sporting calendar.

## ACT and NSW opportunity intelligence

The coordinator dashboard includes a curated, source-linked ACT and NSW opportunity snapshot checked on **29 November 2026**:

- ACT Community Sport Facilities Program 2027 (closed 18 November 2026), with project-value bands, eligible organisation types and preparation actions.
- ACT Club Enhancement Program and Women's Coaching and Officiating Support Program as monitored opportunities where the next round dates are not yet published.
- NSW Local Sport Grant Program 2026/27 (closed 24 August 2026; $2,000–$20,000) and Organisation Support Program 2026/27 (closed 7 September 2026; $10 million total program).
- City of Parramatta Sports & Recreation Grant (up to $2,500; next listed assessment 1 February 2027), explicitly flagged as LGA-specific rather than NSW-wide.
- Dated ACT summer fixtures and selected NSW Athletics championships, displayed in a Leaflet/OpenStreetMap event map with source and directions links.
- Official live-calendar links for NSW Office of Sport events, NSW Athletics and School Sport ACT.

**Important:** this is a manually curated intelligence snapshot, not a live grant API or automated feed. Statuses, eligibility and event details must be rechecked at the official source before a coordinator recommends or shares an opportunity. Unknown future grant dates are labelled as unannounced; they are not guessed. The event date filter uses the visitor's current date, but the underlying event and grant records still require periodic refresh.

Additional ACT/NSW grant records include:
- **2027 ACT Club Enhancement Program:** closed 18 November 2026; $500–$20,000 per application. Eligible ACT clubs and district associations can use the published guidelines to prepare for the next round.
- **ACT State Organisation Support Program:** Category 3 ACT state organisations; up to $35,000 per year. Confirm the current round status directly with Sport and Recreation.
- **ACT Industry Partnership Program:** Category 1 and 2 ACT state organisations; published funding bands and a 25% co-investment requirement. Confirm current round status directly with Sport and Recreation.
- **NSW Office of Sport grant pipeline:** the Office of Sport grants page listed no open grants when checked on 29 November 2026; this is a monitoring prompt, not a claim that no council or other NSW agency funding exists.


## NSW statewide expansion (30 November 2026)

The development branch now includes a statewide NSW discovery framework covering 13 planning regions: Greater Sydney, Central Coast, Hunter, North Coast, New England and North West, Central West, Orana and Far West, Riverina, Murray, South West NSW, Illawarra and Shoalhaven, South Coast, and Southern Tablelands and Snowy.

The framework links to:
- NSW Office of Local Government council lookup and local government directory (the state has 128 councils).
- NSW Grant Finder and the Office of Sport grants pipeline.
- The Active Regional Communities Package, with a warning that eligibility is restricted to its published regional LGA list.
- Regional Sports Infrastructure Fund information.
- NSW Office of Sport events directory.
- Recognised NSW State Sporting Organisation directory and sport-specific calendars.

This is a statewide source-discovery layer, not a claim that all 128 councils' individual grant rounds, local fixtures, clubs or contacts have already been individually verified. Council opportunities must be tied to the correct LGA. The next data-enrichment work is to harvest and verify each council's grants/events pages and relevant regional association and club sources. The regional labels are practical planning groupings, not statutory boundaries.

The phase indicator is positioned directly below the season wheel and above the summary metrics.


## NSW statewide council and sport discovery (30 November 2026)

The NSW intelligence layer now includes a searchable directory of **128 local councils**, sourced from the NSW Office of Local Government's official Local Government Directory. Each council is linked to its official website and assigned to one of the platform's 13 practical planning regions. Regional assignment is a planning aid and should be checked for boundary-sensitive decisions.

The directory is searchable by council name and filterable by planning region. Each council record is explicitly labelled as identified in the official directory; its individual community grants, sport and recreation pages, event calendar, facility booking information and local club contacts are not represented as verified until separately checked.

Additional statewide discovery sources now include:
- NSW recognised State Sporting Organisations and disability sport bodies.
- NSW Government's sport-by-sport club contact directory.
- NSW School Sport Unit representative sport calendar, events, results and regional school associations.
- NSW Office of Sport searchable events directory.
- NSW Joint Organisations network and Local Government NSW.

NSW Government sport guidance notes that local associations set competition dates, times and venues; registration periods and season patterns are indicative only. The platform therefore treats SSO calendars, regional association draws and local club information as the next verification layer rather than inferring fixtures from broad seasonal patterns.

The 13 regional groupings are planning categories, not official NSW administrative regions. The council source is the Office of Local Government directory: https://www.olg.nsw.gov.au/public/local-government-directory. The source snapshot was checked 30 November 2026.


### Verified council-level sport and grant pathways

A first batch of thirteen council-level records has been added with direct official sources and a 30 November 2026 review date: City of Parramatta, Northern Beaches, Wollongong City, Newcastle City, Port Stephens, City of Ryde, Muswellbrook Shire, Singleton, Parkes Shire, Central Coast, Sutherland Shire, Inner West and Hunters Hill. Records distinguish open annual/quarterly opportunities from rounds that have closed, and retain LGA eligibility notes. The interface displays these separately from the 128-council discovery directory and filters them by planning region. This is an initial verified batch, not a claim that all 128 councils have been individually researched.


The council pathway dataset has subsequently been refreshed against current official pages. Parramatta's 2026/27 quarterly assessment dates, Wollongong's December 2026 outcome timing, Singleton's 2027 round dates and Muswellbrook's 30 November 2026 closing date are recorded. Four additional councils were added: Central Coast, Sutherland Shire, Inner West and Hunters Hill. Sutherland's listed ClubGRANTS Category 3 opportunity is explicitly identified as an external program surfaced by Council, not a Council-funded grant.


### NSW club directories and competition calendar signals (30 November 2026)

The NSW source directory now links to verified official discovery services for Football NSW's club directory and player hub, Cricket NSW's Play Cricket club finder and all-abilities pathways, and NSW Athletics' location-based club finder. These are discovery tools rather than a complete static export of every grassroots club; club existence, affiliation, contact details and current registration status must be checked at source.

The first competition calendar records are Cricket NSW's Sydney Women's Competition spring season (18 October–6 December 2026) and summer season (31 January–21 March 2027), plus the statewide senior community cricket pathway. The Cricket NSW source confirms senior competitions operate in more than 100 locations and are administered through different bodies including Country Cricket NSW, Sydney Cricket Association and Veterans Cricket NSW. Local draws, venues and match dates must be confirmed from the relevant association or live fixtures page.

The NSW council pathway batch now contains 128 unique council records. The latest additions cover Maitland's individual sports development grants (Round Four closes 31 January 2027), Cessnock's 2026 sporting facilities grant round (closed; next round not yet confirmed), Port Macquarie-Hastings' sporting scholarship and community grant pathways (current round dates and amounts require confirmation), Lake Macquarie's revised council funding and event sponsorship pathways, Wagga Wagga's 2026/27 recreational and community facilities grants (published guidelines: $1,000–$10,000 with 50% co-contribution), and Orange's sports assistance and facility partnership pathways (up to $15,000 dollar-for-dollar for eligible facility projects). This remains a staged sample, not full coverage of all 128 councils; All 128 councils have now been individually researched. The interface keeps council grant intelligence, competition calendar signals and statewide club-discovery sources as separate layers so users can distinguish verified local funding from broad discovery links.


### North Coast council pathway batch (30 November 2026)

Four further North Coast councils have individually verified pathway records: Ballina Shire (sporting capital works assistance policy and prior Council approval requirements), Byron Shire (community initiatives and events sponsorship), Clarence Valley (Sports Committee Funding Round 2 scheduled to open 1 December 2026, plus community initiatives rounds), and Coffs Harbour City (2026/27 infrastructure renewal round closed; community donations and grant finder also listed). These records distinguish sport-specific funding from broader community grants and policy requirements. The statewide verified council pathway total is now 23 of 128; 105 remain to be researched.


### North Coast council pathway batch 2 (30 November 2026)

Four further North Coast records have been individually checked: Kempsey Shire (2026/27 Sporting Fund, up to $2,500; round closed), Richmond Valley (community financial assistance, $100–$5,000; September round closed and March round expected), Bellingen Shire (sport and recreation eligible under its Community Support Fund; 2026/27 rounds closed), and Lismore City (sport and recreation facility support, including the Crozier Field drainage project and its current venue closure). The Lismore record is a facilities and partnership pathway, not an open club grant. The verified council pathway total is now 27 of 128; 101 remain to be researched.


### New England and North West council pathway batch (30 November 2026)

Four further council records have been individually verified: Armidale Regional (cash community grants and 2026/27 in-kind support rounds), Glen Innes Severn (White Rock Wind Farm Community Fund, open to 14 December 2026, with sport and recreation eligible), Gunnedah Shire (revised $500–$5,000 Small Grants Program; 2026/27 round closed), and Inverell Shire (Sapphire Wind Farm Community Benefit Fund, next round 11 January–19 February 2027, with recent sporting recipients). The verified council pathway total is now 31 of 128; 97 remain to be researched.


### New England and North West council pathway batch 2 (30 November 2026)

Four more council pathways have been researched: Tamworth Regional (2026/27 Annual Donations Program closed, with ongoing sport organisation support and grants information resources), Moree Plains Shire (quarterly Public Donations Fund, Community Enhancement Fund and event partnership support), Narrabri Shire (2026/27 Community Financial Assistance round closed, with up to $3,000 for eligible community organisations), and Tenterfield Shire (annual Community Contributions/Donations process and regional grant discovery links). The verified council pathway total is now 35 of 128; 93 remain to be researched.


### Central West council pathway batch (30 November 2026)

Four Central West councils have been researched: Bathurst Regional (free Grants Hub and closed 2026 ClubGRANTS Category 1 round), Blayney Shire (community financial assistance and up to $25,000 Flagship Funding described in the adopted 2025/26 plan; current round to confirm), Cowra Shire (twice-yearly Community Grants Program, up to $3,000 per financial year, explicitly including sport and recreation), and Dubbo Regional (Playing Field Improvement Fund for clubs paying Council ground-use fees; current operational status requires confirmation because the published policy is dated 2022). The verified council pathway total is now 39 of 128; 89 remain to be researched.


### Central West council pathway batch 2 (30 November 2026)

Four further Central West records have been verified: Mid-Western Regional (2026/27 Community Grants Round 4 opens 1 January 2027, plus community budget proposal process), Forbes Shire (Community Funding Round 2 open to 31 January 2027), Lithgow City (Seven Valleys Community Grants closed, but year-round individual competition sponsorship and limited facility fee waivers remain available), and Narromine Shire (shared Grants Hub, sportsground booking processes and local sporting club directory). The verified council pathway total is now 43 of 128; 85 remain to be researched.


### Orana and Far West council pathway batch (30 November 2026)

Four further councils have been researched: Broken Hill City (Community Assistance Grants capped at $5,000 per grant and recent $142,935 sport infrastructure funding to Council), Bourke Shire (year-round community financial assistance applications with a monthly Council agenda deadline), Cobar Shire (2027/28 donations applications for sporting and community organisations closing 23 January 2027), and Walgett Shire (Section 356 grants up to $3,000, with registered sporting clubs eligible and quarterly Council consideration). The verified council pathway total is now 47 of 128; 81 remain to be researched.


### Riverina council pathway batch (30 November 2026)

Four Riverina council pathways have been added: Griffith City (open Community Grant Program capped at $2,500, plus year-round Individual Achievement Grants), Leeton Shire (most recent Community Strengthening Grants round closed in April 2026; 2026/27 dates need confirmation), Narrandera Shire (annual Financial Assistance Program and free Grants Hub for sporting groups), and Temora Shire (Council support for external sports facility grant applications and event sponsorship). The verified council pathway total is now 51 of 128; 77 remain to be researched.


### Illawarra, Shoalhaven and South Coast council pathway batch (30 November 2026)

Four further councils have been researched: Shellharbour City (2026/27 Financial Assistance Round 2 open to 12 February 2027, plus seasonal sportsfield allocation), Shoalhaven City (2026/27 Community Wellbeing Grants closed; annual sport and recreation grant stream and community-led project portal), Kiama (policy for grant-funded works on Council-owned facilities and current netball court upgrade), and Eurobodalla Shire (2027 wellbeing/events grants closed, plus sporting club project proposals, support letters and seasonal sportsground bookings). The verified council pathway total is now 55 of 128; 73 remain to be researched.


### South Coast and Southern Tablelands council pathway batch (30 November 2026)

Four additional councils have been individually checked: Bega Valley Shire (sportsground seasonal/casual hire, facility plans and grant expression-of-interest register), Queanbeyan-Palerang Regional (annual community grants, sportsground hire assistance and ClubGRANTS next opening February 2027), Yass Valley (free GrantGuru discovery portal; no open Council-managed sport grant identified on the current page), and Goulburn Mulwaree (year-round financial assistance, February event sponsorship round and ClubGRANTS next opening February 2027). The verified council pathway total is now 59 of 128; 69 remain to be researched.


### South West NSW and Riverina council pathway batch (30 November 2026)

Four further council pathways have been checked: Hilltops (2026/27 Financial Assistance and Sponsorship Program closed; free GrantGuru portal), Cootamundra-Gundagai Regional (annual donations programme explicitly supporting sporting clubs, with next annual round expected 1 April–end May 2027), Junee Shire (annual grants programme with club facility structures and community infrastructure categories; current 2026/27 dates need confirmation), and Coolamon Shire (Ardlethan Tin Mine Fund Round 2 closed; Round 3 expected in 2027). The verified council pathway total is now 63 of 128; 65 remain to be researched.


### Murray council pathway batch (30 November 2026)

Four further Murray councils have been researched: Albury City (draft 2026/27 schedule identifies sport and recreation, sporting user group and SportsAlbury allocations; free Albury Wodonga Grants Hub), Berrigan Shire (free GrantGuru portal and open-space facility planning), Edward River (2026/27 Community Grants up to $3,000 closed, plus Grant Finder and clear sponsorship exclusions for championship teams), and Federation Council (2026/27 Community Grants outcomes endorsed 19 November, including three sporting recipients; local ClubGRANTS pathway). The verified council pathway total is now 67 of 128; 61 remain to be researched.


### Greater Sydney council pathway batch (30 November 2026)

Four Greater Sydney councils have been individually researched: Sydney City (2026 grants framework and year-round targeted quick response/in-kind programmes), Bayside (2026 Community Grants closed, year-round donations and 50% venue fee waivers plus sportsground allocations), Blacktown City (Community Small Grants open to 31 March 2027 and ClubGRANTS Category 1 opening March 2027), and Canterbury-Bankstown (2026/27 grants Sport and Recreation stream closed, with 106 organisations funded from a $585,000 pool). The verified council pathway total is now 71 of 128; 57 remain to be researched.


### Greater Sydney council pathway batch 2 (30 November 2026)

Four more Greater Sydney councils have been researched: Cumberland (2026/27 Community Grants Round 1 approved, including youth sport hardship assistance up to $1,000; further round expected February), Campbelltown City (Campbelltown Cares, Vibrant Campbelltown and Youth Week funding streams; 2026 rounds closed), Camden (2026/27 allocations of $226,058.90 across 73 community grants and sponsorship projects, including Sport and Recreation), and Penrith City (2026/27 Community Funding Round 2 opens 1 February 2027, with Thriving Communities and Local Events streams). The verified council pathway total is now 75 of 128; 53 remain to be researched.


### Greater Sydney council pathway batch 3 (30 November 2026)

Four further Greater Sydney councils have been researched: Hawkesbury City (Community Sponsorship categories include representative sport and facility hire; Hawkesbury Sports Council manages 23 fields), Hornsby Shire (community event and place-activation grants, Youth Trust representative grants and sportsground subsidies), Ku-ring-gai (2027 Community Grants open to 17 January, with multiple sporting club and inclusive sport recipients), and Lane Cove (Community Assistance Grants up to $10,000, Cultural Venue Hire Subsidy up to $4,000 and ClubGRANTS; current published round dates have passed). The verified council pathway total is now 79 of 128; 49 remain to be researched.


### Greater Sydney council pathway batch 4 (30 November 2026)

Four more Greater Sydney councils have been checked: Liverpool City (ongoing junior and disability sporting grants, representative sporting donations and sportsfield fee reductions up to $7,000), Randwick City (Community Connect up to $10,000, year-round fee support and local ClubGRANTS), Waverley (twice-yearly Community and Cultural Grants for social, cultural and recreational benefit), and Woollahra (2026/27 grants and sponsorship awards made; next round opens April 2027). The verified council pathway total is now 83 of 128; 45 remain to be researched.


### Greater Sydney council pathway batch 5 (30 November 2026)

Four further Greater Sydney councils have been researched: North Sydney (2026 Small and Creative Grants round closed; local ClubGRANTS date needs updating), Mosman (2026/27 community grants closed, up to $5,000 per applicant and recent netball/triathlon recipients), Willoughby City (Round 3 opens 1 February 2027, with a Sport, Recreation and Athlete Development minor grant stream up to $500 and concessional facility hire), and Strathfield (year-round Small Grants with next assessment 31 January 2027, plus Winter 2026 sportsground allocation open to 6 February 2027). The verified council pathway total is now 87 of 128; 41 remain to be researched.


### Greater Sydney council pathway batch 6 (30 November 2026)

Four further Greater Sydney councils have been researched: City of Canada Bay (2026 Community Grants closed, but ClubGRANTS Category 2 supports grassroots sport year-round and small sporting donations are available), The Hills Shire (Minor Grants up to $1,000 open year-round to 30 June 2027), Wollondilly Shire (sport/leisure/recreation grant category up to $1,000 and 2026/27 sponsorship and donations open to 30 June 2027), and Blue Mountains City (Community Assistance Program up to $1,000/$1,750 and local ClubGRANTS Category 2 grassroots sport pathways). The verified council pathway total is now 91 of 128; 37 remain to be researched.


### Central Coast, Hunter and North Coast council pathway batch (30 November 2026)

Four further councils have been researched: Central Coast (2026/27 Community Support Grants up to $5,000 open to 30 June 2027, plus $20,000 Community Events/Place Activation stream), Newcastle City (annual Recreation Facilities Grant up to $10,000 with 50% match; 2027 Youth Week grant open), Mid-Coast (58 fields and a formal club project-scoping/landowner support process for external facility grants), and Nambucca Valley (2026/27 Community Grants up to $5,000, Round 2 closed, with a previous basketball association recipient). The verified council pathway total is now 95 of 128; 33 remain to be researched.


### Greater Sydney council pathway batch 7 (30 November 2026)

Four more Greater Sydney councils have been researched: Fairfield City (THRIVE Small Group Grants up to $3,000 year-round, 2027 Community Development rounds and Mayoral sport scholarships up to $2,000), Georges River (Community Grants up to $10,000/$25,000 and 2026/27 Venue Hire Grants open), Ryde (2026 Community Grants Sport and Recreation stream closed, with ClubGRANTS Category 2 supporting sport through local clubs), and Burwood (annual Community Grants, Mayoral sport donations up to $1,000 and a current community-led activity grant opportunity). The verified council pathway total is now 99 of 128; 29 remain to be researched.


### Greater Sydney and Hunter council pathway batch 8 (30 November 2026)

Four further councils have been checked: Parramatta (2026/27 quarterly Sports and Recreation Grant up to $2,500, with next assessment 1 February 2027), Northern Beaches (2026/27 Sport and Recreation Infrastructure Grants of $10,000–$35,000, round closed and recipients announced), Sutherland Shire (2027 Community Grants reopen in February and ClubGRANTS Category 3 infrastructure opens 1 February 2027), and Dungog Shire (12 sportsgrounds and facility management pathways verified; no dedicated local sports grant round identified). The verified council pathway total is now 103 of 128; 25 remain to be researched.


### Data quality reconciliation (30 November 2026)

A duplicate and naming audit found six repeated council intelligence entries created while enriching councils already present in the initial set, plus two council-name mismatches (Maitland and Federation). The dataset has been reconciled: duplicate entries removed, council names aligned to the official 128-council directory, and directory record statuses synchronised with the verified intelligence pathways. The correct unique verified total is **97 of 128**, leaving **31 councils** for individual research. Earlier intermediate batch totals are superseded by this reconciled count.


### Orana and Far West / Riverina council pathway batch (30 November 2026)

Four additional councils have been researched: Balranald Shire (Iluka Resources funding awarded $155,400 to local projects including cricket, football/netball and soccer clubs; Sunraysia Solar sponsorship advertised in October 2026), Bland Shire (new Community Funding Program and rates-equivalent donations for sporting organisations; 2026/27 dates pending), Bogan Shire (2027 sports awards nominations open to 11 December and youth sport activity; no dedicated sports grant identified), and Brewarrina Shire (Council-managed sports venue hire and facility support; no dedicated sports grant identified). The verified unique council pathway total is now 101 of 128; 27 remain to be researched.


### Central West, Riverina and Orana/Far West council pathway batch (30 November 2026)

Four further councils have been researched: Cabonne (year-round Event Sponsorship $5,000–$20,000 and matched Community Assistance up to $5,000), Carrathool Shire (annual Community Grants Scheme up to $1,500, with previous football, bowls, golf and recreation recipients), Central Darling Shire (2026/27 Community Grants page and 2026 meeting deadlines; next submission date and limits require Council confirmation), and Coonamble Shire (grant discovery portal, sports club directory and Council facility access; no current local sport grant listed). The verified unique council pathway total is now 105 of 128; 23 remain to be researched.


### Central West, Murray, New England and Riverina council pathway batch (30 November 2026)

Four more councils have been individually checked: Gilgandra Shire (Small Community Projects Fund open, up to $1,000 with matching support), Greater Hume Shire (annual Community Development Grants up to $4,000 per organisation, sport/recreation eligible, plus mandatory Council approval before external facility grant applications), Gwydir Shire (active Grant-Finder and historical sport infrastructure awards), and Hay Shire (2026/27 Community Small Grants Program announced open; amount and close date require confirmation). The verified unique council pathway total is now 109 of 128; 19 remain to be researched.


### North Coast, Central West, New England and Murray council pathway batch (30 November 2026)

Four additional councils have been researched: Kyogle (2026 Community Grants and Event Sponsorship rounds closed; next event round opens 1 April 2027), Lachlan Shire (twice-yearly Community Donation and Event Support rounds, plus small donations and in-kind assistance outside rounds), Liverpool Plains Shire (2026/27 Community Grants up to $2,000 closed; Council support letters and separate landowner consent process), and Lockhart Shire (Riverina Water 2026/27 grants allocation of $20,000 for Lockhart LGA, applications closed and outcomes due 18 December). The verified unique council pathway total is now 113 of 128; 15 remain to be researched.


### Murray, Riverina, Central West and Southern Tablelands council pathway batch (30 November 2026)

Four further councils have been researched: Murray River (2026/27 Community Grants Round 1 allocated $33,000 to 12 projects, with Round 2 funding reduced but not yet scheduled), Murrumbidgee (Grant Finder and $20,000 annual Coleambally Solar Farm Community Fund; its standard $2,000 community grants explicitly exclude sporting organisations), Oberon (Financial Assistance Policy applies to sporting organisations and facility access is managed by Council), and Snowy Monaro Regional (2026 Boco Rock Community Enhancement Fund allocated $288,156.92, including multiple sporting club projects; next annual round dates pending). The verified unique council pathway total is now 117 of 128; 11 remain to be researched.


### Riverina, North Coast, New England and Southern Tablelands council pathway batch (30 November 2026)

Four further councils have been researched: Snowy Valleys (annual Community Grants and seasonal/annual/casual sportsground bookings), Tweed Shire (2026 Community Grants up to $5,000, with multiple sporting recipients; 2027 dates pending), Upper Hunter Shire (ongoing Section 356 sporting assistance up to $2,000 and Goulburn River Solar Fund for sporting facilities; next round later in 2026/27), and Upper Lachlan Shire (free Grant Funding Finder and Stronger Communities Programme Round 10 up to $20,000, with MP nominations closing 30 November 2026). The verified unique council pathway total is now 121 of 128; 7 remain to be researched.


### New England and North West, Orana/Far West council pathway batch (30 November 2026)

Four further councils have been researched: Uralla Shire (Community Grants up to $3,000 for organisations and $300 for individuals under older guidelines; current dates require confirmation), Walcha (2026 grants/donations round closed; representative team sponsorship is expressly excluded), Warren Shire (2026/27 sporting facility donations, project partnerships and external grant support), and Warrumbungle Shire (2026/27 grants up to $500; Round 2 cancelled pending a programme review announced 20 November). The verified unique council pathway total is now 125 of 128; 3 remain to be researched.


### Final statewide council research batch (30 November 2026)

The final three councils have been individually researched: Weddin Shire (Community Project Support guidelines and 2026 Local Sport Grant round closed), Wentworth Shire (year-round fee waivers up to $2,000, quarterly Financial Assistance Program and 2026/27 event funding open year-round, with recurring sports events excluded), and Wingecarribee Shire (2025–2029 Community Financial Assistance Framework includes sporting organisations, with annual community grants, assistance, event sponsorship, kick-starter grants and representative sport donations; 2026/27 budget allocated). The council research count is now **128 of 128**. All councils have an individually checked pathway record; some are direct grants, some are broader community support or facilities pathways, and some explicitly record that no dedicated local sports grant was found.


### Current statewide position

As at 30 November 2026, all **128 NSW councils** have an individually researched council intelligence record. The directory and intelligence arrays contain 128 unique, matching council names, with no unresearched default-status entries. The records are source-linked and distinguish open opportunities from closed rounds, recurring programmes, facility pathways and discovery tools. They are council-level intelligence, not a claim that every local club or every grant has been captured.


### Inclusive club and programme directory (30 November 2026)

The NSW inclusive directory now contains **68 source-checked club, hub and programme pathways** across football, cricket, wheelchair sport, wheelchair AFL, wheelchair basketball, wheelchair rugby, wheelchair tennis, para-athletics and frame running. It draws on Sport Inclusion NSW & ACT's Disability Sport Directory, Football NSW's football4all programme listings and Cricket NSW's All Abilities pathways.

Eight football4all records now include published contact names, email addresses, phone numbers where supplied, venue, session time and cost. The published 2026 season dates for North Sydney United have passed; the interface explicitly prompts coordinators to contact clubs for 2027 dates rather than presenting historic sessions as current. Other records retain a contact-confirmation note where the source does not publish a complete timetable.

The directory supports search across organisation, sport, suburb, programme and inclusion focus, and filters by the selected NSW planning region. Every entry has a source and review date. These are discovery leads, not confirmation that a programme is currently recruiting, has capacity or can meet an individual's support requirements. Confirm current delivery, age groups, venue accessibility, costs, support arrangements and contact details directly with each organisation.

Sources:
- Sport Inclusion NSW & ACT, [Disability Sport Directory](https://www.sportinclusionnsw.com.au/events), [wheelchair sport and physical disability programmes](https://www.sportinclusionnsw.com.au/events/wheelchair-sport), including [wheelchair tennis pathways](https://www.sportinclusionnsw.com.au/events/disability/physical-disability), and [football programmes](https://www.sportinclusionnsw.com.au/events/football).
- Football NSW, [football4all programme details and club contacts](https://footballnsw.com.au/player-hub/inclusion-football/football4all-programs/).
- Cricket NSW, [All Abilities Cricket](https://www.cricketnsw.com.au/all-abilities).
