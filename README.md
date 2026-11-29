# Good Sports Australian Sporting Season Intelligence Wheel

A standalone, responsive planning tool for Good Sports coordinators. It helps coordinators understand broad community-sport rhythms, identify useful engagement windows and align support with the realities of club volunteers.

## What it does

- **Annual season wheel:** explore 37 community sporting codes across five indicative phases: pre-season, mid-season, finals, post-season and off-season.
- **Sport-specific context:** read notes about variations between formats, age groups, local associations and competition pathways.
- **Good Sports engagement guide:** see suggested coordinator opportunities and approaches for the selected sporting phase.
- **Behaviour-change-informed recommendations:** the coordinator guidance uses COM-B (capability, opportunity and motivation) to help identify what may make a desired club practice easier or harder. It translates that diagnosis into small, practical support options rather than displaying theory as a score.
- **Healthier partnerships in sport:** prompts help coordinators and clubs consider values alignment, harmful product marketing, sponsor activation, member data and healthier partnership alternatives.
- **Regional planning lens:** select an Australian state or territory to surface local planning checks. ACT and NSW currently have source-linked season guidance; other regions remain prompts for local validation.
- **Compare sporting codes:** select multiple codes and compare their indicative phases for the selected month.
- **Campaign and resource alignment:** use the existing month-by-month campaign calendar, Good Sports connections, lead-time prompts and official resource links.
- **Coordinator reporting:** export the annual sport/month matrix as CSV or print/save a planning report.
- **Customise the wheel:** adjust phase labels, colours and filter visibility. Preferences are saved in the browser.

## Data quality and limitations

The Australian Sports Commission's Australian Sports Directory is used as a reference for the breadth of recognised sports and national sporting bodies. The expanded catalogue is a starting point, not a complete list of every community sport or local discipline.

Season spans are **indicative planning patterns**, not official competition dates or a verified measure of club capacity. Sporting calendars vary by state, association, age group, competition format, local facility and year. A sport shown as year-round may still have local registration, pennant, event or volunteer peaks.

Regional data is being built progressively:
- **ACT:** ACT Government sportsground allocation seasons and natural-turf maintenance shutdown periods are linked in the interface. These describe ground access, not every sport's competition dates.
- **NSW:** NSW Government guidance describes common winter and summer patterns and confirms that local associations determine competition dates, times and venues. It is not a complete statewide fixture database.
- **Other jurisdictions:** use the regional notes as prompts only until state-specific official sources and local association data are added.

Before scheduling outreach, coordinators should confirm dates and local conditions with the relevant state sporting organisation, local association, council or club. The engagement guide is a conversation aid; it should not be used to assume a club or volunteer is available.

Campaign dates and statuses should be checked with the named organiser. Items marked provisional, seasonal, TBC or requiring research must not be presented as confirmed.

## Behaviour change and healthier partnerships

The coordinator guidance uses the COM-B model as a practical behaviour diagnosis: capability, opportunity and motivation interact to influence behaviour. The interface asks coordinators to consider whether the club has the knowledge and skills, practical conditions and motivation needed to take a step. This is informed by the Behaviour Change Wheel literature; it does not claim to diagnose a club without speaking with its people.

Healthier partnership prompts are informed by public VicHealth material and the public description of Common Cause Australia's *Healthier Partnerships in Sport Message Guide* (Kate May and Mark Chenery, 2024). The message guide itself is access-controlled. This repository does not reproduce its restricted content; coordinators should request the guide through Common Cause if they need to apply its specific messaging recommendations.

## Sources

- Australian Sports Commission, [Australian Sports Directory](https://www.ausport.gov.au/australian_sports_directory).
- NSW Government, [Recognised State Sporting Organisations and community sport seasons](https://www.nsw.gov.au/sport-and-recreation/running-your-club-or-organisation/recognised-sso-nsw).
- ACT Government, [Sportsground booking and information](https://actsportsgrounds.act.gov.au/information/booking-and-information).
- Michie, van Stralen and West (2011), [The Behaviour Change Wheel: a new method for characterising and designing behaviour change interventions](https://pmc.ncbi.nlm.nih.gov/articles/3096582/).
- VicHealth, [Healthier Partnerships in Sport](https://www.vichealth.vic.gov.au/research-impact/research-at-vichealth/research-highlights/healthier-partnerships-in-sport).
- Common Cause Australia, [Healthier Partnerships in Sport Message Guide](https://www.commoncause.com.au/healthier-partnerships-in-sport-message-guide) (access-controlled).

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
