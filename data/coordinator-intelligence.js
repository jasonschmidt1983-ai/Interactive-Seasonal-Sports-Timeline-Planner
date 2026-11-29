/* Additional sport catalogue and coordinator decision-support guidance.
   Season spans are planning hypotheses only. Validate locally before publishing dates. */
window.GS_ADDITIONAL_SPORTS = [
 {code:'Athletics',category:'specialty',spans:[['mid',0,2],['finals',2,3],['post',3,5],['pre',5,7],['mid',7,10],['finals',10,11],['post',11,12]]},
 {code:'Baseball',category:'field-summer',spans:[['mid',0,2],['finals',2,3],['post',3,7],['pre',7,9],['mid',9,12]]},
 {code:'Water Polo',category:'aquatic',spans:[['mid',0,3],['post',3,5],['pre',5,7],['mid',7,11],['finals',11,12]]},
 {code:'Futsal',category:'indoor-court',spans:[['mid',0,2],['post',2,3],['pre',3,4],['mid',4,8],['finals',8,9],['pre',9,10],['mid',10,12]]},
 {code:'Badminton',category:'indoor-court',spans:[['mid',0,12]]},
 {code:'Table Tennis',category:'indoor-court',spans:[['mid',0,12]]},
 {code:'Squash',category:'indoor-court',spans:[['mid',0,12]]},
 {code:'Bowls',category:'specialty',spans:[['mid',0,3],['post',3,4],['pre',4,5],['mid',5,9],['finals',9,10],['mid',10,12]]},
 {code:'Cycling',category:'specialty',spans:[['mid',0,12]]},
 {code:'Triathlon',category:'specialty',spans:[['mid',0,3],['post',3,5],['pre',5,7],['mid',7,10],['finals',10,11],['post',11,12]]},
 {code:'Rowing',category:'specialty',spans:[['mid',0,3],['post',3,5],['pre',5,7],['mid',7,10],['finals',10,11],['post',11,12]]},
 {code:'Sailing',category:'specialty',spans:[['mid',0,3],['post',3,5],['pre',5,7],['mid',7,11],['finals',11,12]]},
 {code:'Archery',category:'specialty',spans:[['mid',0,12]]},
 {code:'Gymnastics',category:'indoor-court',spans:[['mid',0,5],['finals',5,6],['post',6,7],['pre',7,8],['mid',8,11],['finals',11,12]]},
 {code:'Lacrosse',category:'field-winter',spans:[['off',0,1],['pre',1,3],['mid',3,8],['finals',8,9],['post',9,12]]},
 {code:'Dragon Boat',category:'aquatic',spans:[['mid',0,3],['post',3,5],['pre',5,7],['mid',7,11],['finals',11,12]]},
 {code:'Orienteering',category:'specialty',spans:[['mid',0,12]]},
 {code:'Equestrian',category:'specialty',spans:[['mid',0,12]]},
 {code:'Judo',category:'specialty',spans:[['mid',0,12]]},
 {code:'Surfing',category:'aquatic',spans:[['mid',0,12]]},
 {code:'Paddling',category:'aquatic',spans:[['mid',0,12]]},
 {code:'Flying Disc',category:'field-winter',spans:[['off',0,1],['pre',1,3],['mid',3,8],['finals',8,9],['post',9,12]]}
];
window.GS_SPORT_SEASON_CONTEXT = {
 'Athletics':'Track and field, road running, cross-country and school athletics have distinct calendars; events and club training can operate year-round.',
 'Baseball':'Summer is a common community pattern in several states, but local leagues, school competitions and representative pathways vary.',
 'Water Polo':'Indoor and outdoor competitions, age groups and state pathways can run across different parts of the year; check local association fixtures.',
 'Futsal':'Often runs in multiple indoor competition blocks, including winter or summer formats. Venue availability and association calendars drive timing.',
 'Badminton':'Typically an indoor, year-round participation sport with local pennant, social and tournament peaks.',
 'Table Tennis':'Typically an indoor, year-round sport; association pennants, school competitions and tournaments create local peaks.',
 'Squash':'Generally available year-round. Club pennants, social competitions and facility programming determine local activity.',
 'Bowls':'Many clubs operate year-round, with pennant, championship and social calendars varying by state and climate.',
 'Cycling':'Road, track, mountain bike, BMX and recreational riding have different event calendars; weather and daylight affect local peaks.',
 'Triathlon':'Event calendars are seasonal but training is year-round. Heat, water conditions and event location influence timing.',
 'Rowing':'Regattas and school/club seasons vary by state, school term and waterway conditions; winter training may continue outside regatta peaks.',
 'Sailing':'Seasonality varies by location, class and conditions. Some clubs operate year-round with stronger event periods in warmer months.',
 'Archery':'Often a year-round club sport with outdoor, indoor and target disciplines creating different competition calendars.',
 'Gymnastics':'Clubs generally operate across the year, with competition, grading, display and school holiday schedules varying by program.',
 'Lacrosse':'A winter competition pattern is common in some southern jurisdictions; local associations and formats must be checked.',
 'Dragon Boat':'Training can be year-round, while regatta timing varies by state, water conditions and local paddling calendars.',
 'Orienteering':'Events may run throughout the year; terrain, daylight, weather and state series calendars shape local activity.',
 'Equestrian':'Competition and club activity vary substantially by discipline, venue, weather and biosecurity conditions; no single national season applies.',
 'Judo':'Typically year-round club training, with grading, tournaments and state/national events creating local peaks.',
 'Surfing':'Conditions and competition schedules vary by coastline, season and discipline; club activity may be year-round.',
 'Paddling':'Canoe, kayak and other paddle disciplines have different event calendars; water and weather conditions matter.',
 'Flying Disc':'Ultimate and disc golf have different formats and seasonal patterns; local leagues and venue access determine timing.'
};
window.GS_REGIONAL_GUIDANCE = {
 ACT:{summary:'ACT Government sportsgrounds use defined winter and summer allocation seasons. Natural turf maintenance closures occur around the changeovers; synthetic venues and indoor sports may differ.',source:'https://actsportsgrounds.act.gov.au/information/booking-and-information'},
 NSW:{summary:'NSW Government describes common winter (April–August) and summer (September–March) patterns, but local associations set competition days, times and venues. Year-round sports and regional exceptions are common.',source:'https://www.nsw.gov.au/sport-and-recreation/running-your-club-or-organisation/recognised-sso-nsw'}
};
window.GS_COMB_GUIDANCE = {
 pre:{target:'Support a club to plan one realistic Good Sports action before its next competition period.',capability:'Does the committee know what the next step is and how to complete it?',opportunity:'Can the club find time, people and practical resources to do it?',motivation:'Does the action connect with something the club already values or wants to improve?',design:'Break the action into a small step, provide a ready-to-use resource and agree who will help.'},
 mid:{target:'Make one positive practice easier to repeat during the active season.',capability:'Do volunteers know what to do in the moment?',opportunity:'Can the action fit an existing training, match-day or committee routine?',motivation:'Will the club see an immediate benefit for members, families or volunteers?',design:'Use prompts, role modelling and simple environmental changes rather than extra meetings.'},
 finals:{target:'Support safer, healthier end-of-season events and celebrations.',capability:'Do event organisers know the practical options and expectations?',opportunity:'Are alcohol-free, inclusive and healthy options easy to access and promote?',motivation:'Can the approach be framed around a great experience for players, families and supporters?',design:'Provide a short event checklist and make the healthier option the easy default.'},
 post:{target:'Turn the season reflection into one agreed improvement for next season.',capability:'Can the club identify what worked and what needs attention?',opportunity:'Is there a handover, debrief or committee planning moment to use?',motivation:'Can the improvement be linked to club identity, member feedback and shared priorities?',design:'Use reflective questions, recognise progress and document one small next step.'},
 off:{target:'Build confidence and systems that make healthier club practices sustainable.',capability:'Does the club have the knowledge, skills and templates it needs?',opportunity:'Are policies, roles, facilities and partnerships supportive of the desired practice?',motivation:'Do leaders see the change as part of the club they want to be?',design:'Offer tailored training, peer examples and practical support to embed the change in normal club systems.'}
};
window.GS_HEALTHIER_PARTNERSHIPS = {
 prompt:'Does this sponsor or partner align with the club’s values and the environment it wants to create for members, children and families?',
 risks:['Gambling products and services','Alcohol products and promotion','Unhealthy food and drink marketing','Sponsor access to member contact lists or direct marketing'],
 conversation:'Start with the club’s values and the benefits it wants to create. Explore what the partner is asking for in return, who will see the promotion and whether the arrangement fits the club’s responsibilities to members and young people.',
 alternatives:['Local trades and professional services','Health and wellbeing providers','Sport and recreation businesses','Education, community and local employers'],
 practical:'Map the club’s assets and what it can offer, agree mutual value, check brand activation and data access, and consider a staged transition where an existing agreement cannot end immediately.',
 source:'https://www.vichealth.vic.gov.au/research-impact/research-at-vichealth/research-highlights/healthier-partnerships-in-sport',
 messageGuide:'https://www.commoncause.com.au/healthier-partnerships-in-sport-message-guide',
 framework:{
  vision:'Values-aligned partnerships help community sport thrive.',
  barrier:'Finding and maintaining values-aligned partnerships takes time, expertise and resources that many clubs and associations do not have.',
  action:'Offer practical support and pathways to identify, approach and retain partners whose values fit the club and its community.',
  conversationSteps:[
   'Acknowledge the club’s need for reliable funding and the real work involved in finding partners.',
   'Start with the club’s values, its local community and the environment it wants for members, children and families.',
   'Explore the benefits and obligations in the current arrangement without judging past decisions.',
   'Offer practical help to map club assets, identify prospective partners and shape a mutually beneficial proposal.',
   'Agree one realistic next step and offer follow-up support.'
  ],
  discussionOrder:[
   {topic:'Gambling',prompt:'Explore whether gambling-related promotion fits the club’s values and the environment it wants for children and families.'},
   {topic:'Alcohol',prompt:'Discuss how alcohol-related promotion appears around junior participation, family events and club activities.'},
   {topic:'Unhealthy food and drinks',prompt:'Consider what food and drink marketing members and young people see, and what healthier options could be promoted.'}
  ],
  childFocus:'When a club wants to discuss potential harms, focus on children’s exposure to marketing and how repeated promotion can shape what becomes familiar or normal. Keep the conversation specific and avoid broad attacks on industries.',
  language:{
   avoid:['Sponsorship','Harmful industries don’t belong in sport','Junk food','Stop / avoid','Lucrative / profitable','Necessary','Win-win'],
   prefer:['Partnership','Values-aligned','Unhealthy food and drinks','Support','Sustainable funding','Important / valuable','Mutual benefit']
  },
  fundingAlternatives:[
   'Local trades and professional services',
   'Health and wellbeing providers',
   'Sport and recreation businesses',
   'Education providers and community employers',
   'Local businesses with a genuine connection to the club or its members'
  ],
  safeguards:[
   'Check what brand activation, signage, uniforms, events and digital promotion the partner expects.',
   'Check whether the partner can access member details, contact lists or direct-marketing channels.',
   'Consider who will see the promotion, particularly children and young people.',
   'Review agreement terms, renewal dates and exit clauses; where an agreement cannot change immediately, plan a supported transition.'
  ],
  sourceNote:'Messaging principles supplied by the user from the Healthier Partnerships in Sport Message Guide by Kate May and Mark Chenery. Use as a conversation approach, not a compliance test or a judgement of clubs.'
 }
};


/* Healthy Persuasions: values-led message design based on the user-supplied guide summary. */
window.GS_HEALTHY_PERSUASIONS = {
 principles:[
  {title:'Externalise the problem',detail:'Describe external barriers such as marketing, product availability, pricing, commercial practices and the environment around sport. Do not blame individuals or imply that people simply need to make better choices.'},
  {title:'Lead with shared values',detail:'Connect the message to fairness, honesty, equality, social justice, protecting others and the wellbeing of the local community. Use evidence to support the story, not as the whole story.'},
  {title:'Stay with the positive story',detail:'State the desired future and the practical solution. Do not repeat industry or opposition talking points, even to rebut them; avoid turning the conversation into a myth-busting debate.'},
  {title:'Create something good',detail:'Talk about more healthy options, better environments and higher standards. Prefer constructive language over bans, crackdowns or restrictions.'}
 ],
 topics:{
  general:{vision:'Every club can create a welcoming environment where members, families and volunteers can thrive.',barrier:'The environment around sport can shape what people see, experience and come to expect, while clubs are balancing many demands with limited resources.',action:'Support clubs with practical tools, shared standards and local partnerships that make healthier options easier to provide.',message:'Every sporting community should be a place where people feel welcome and supported. Clubs already do important work to bring people together, but the environment around sport can make healthy options easier or harder to access. Good Sports works alongside clubs to build stronger environments, support local priorities and make positive changes practical.'},
  alcohol:{vision:'Every player, volunteer and family deserves a safe, welcoming sporting environment.',barrier:'Alcohol product promotion and the way alcohol is made available around sport can undermine the environment clubs are working to create.',action:'Good Sports helps clubs set higher standards, strengthen safer practices and create social environments that put people and community wellbeing first.',message:'Every family deserves a safe and welcoming sporting environment. Clubs work hard to create positive experiences, but alcohol product promotion and poor alcohol practices can undermine those efforts. Good Sports helps clubs set higher standards and create healthier, safer environments for players, families and communities.'},
  food:{vision:'Children and families should see healthy food and drink options as a normal part of community sport.',barrier:'Unhealthy food and drink marketing and limited access to appealing healthy options can shape what people see as normal around sport.',action:'Support clubs and venues to make healthy options more visible, accessible and appealing, and to build partnerships that reinforce those standards.',message:'Community sport can help make healthy food and drink options part of everyday life. Clubs want to provide a positive environment for members and families, but unhealthy product marketing and limited healthy options can make that harder. Good Sports can help clubs and venues make healthier options easier to find and promote.'},
  children:{vision:'Children should grow up in sporting environments surrounded by positive influences.',barrier:'Repeated marketing around sport can make products and brands familiar to children and shape what they see as normal.',action:'Help clubs consider children’s exposure and create higher standards for the messages, promotions and partnerships visible in junior and family settings.',message:'Children should be able to enjoy community sport surrounded by positive influences. Marketing is part of the environment they experience, including at games, events and online. Good Sports can support clubs to consider what children see and create higher standards that reflect the values of their families and communities.'}
 },
 phaseLens:{pre:'Use the planning period to agree club values, review existing arrangements and identify healthy options and potential local partners before the season becomes busy.',mid:'Keep the focus on what members and families experience at training, games and club facilities. Suggest one practical improvement that fits existing routines.',finals:'Consider the full event environment, including promotions, celebrations, food and drink options, and what junior players and families see.',post:'Use the season debrief to ask members and families what made the club welcoming and what could be improved in the environment next season.',off:'Use the quieter period to build shared understanding, review policies and agreements, and develop values-aligned partner opportunities.'},
 language:{prefer:['Healthy options','Higher standards','Protect children','Fairness','Community wellbeing','Values-aligned','Support','Better environments'],avoid:['Healthy choices','People need more self-control','Personal responsibility as the main explanation','Ban / crack down / force','Repeating opposition or industry talking points','Blaming individuals or communities']},
 note:'Practical messaging guidance based on the user-supplied summary of the Healthy Persuasions Message Guide. Adapt wording to the audience and approved organisational positions.'
};


/* Contextual Good Sports engagement playbook: audience, message and practical offer by phase/topic. */
window.GS_ENGAGEMENT_PLAYBOOK = {
 phases:{
  pre:{audience:'Club presidents, secretaries, registrars, coaches and incoming committee members',why:'They are setting up the season and can build new practices into existing plans before routines become fixed.',action:'Offer a 20-minute season-readiness conversation. Choose one achievable priority, identify who can lead it and provide the relevant Good Sports resource or template.',ask:'What is already on your pre-season checklist, and where would a little support make the biggest difference?',followup:'Send one relevant resource and agree a date to check progress before the first rounds.'},
  mid:{audience:'The club contact responsible for the relevant day-to-day area, such as the canteen/bar lead, team manager, coach or wellbeing contact',why:'The club is delivering weekly activity; short, practical support is more useful than adding another meeting.',action:'Offer a brief sideline or existing-meeting check-in and help solve one issue the club has identified. Keep any change small enough to fit current routines.',ask:'What is one thing that would make the club environment work better for players, families or volunteers this month?',followup:'Agree one small action and send a concise resource the club can use straight away.'},
  finals:{audience:'Event coordinator, ground manager, team manager and the committee member overseeing presentations or celebrations',why:'Events and volunteer workloads peak. Focus on immediate safety, member experience and child-friendly environments; defer non-urgent administration.',action:'Offer a short event-environment check covering promotions, food and drink options, safe celebrations, transport and junior/family exposure.',ask:'What would help make finals and presentation events safe, welcoming and positive for everyone attending?',followup:'Provide one event checklist or resource and schedule broader planning after finals.'},
  post:{audience:'President, secretary, outgoing and incoming committee members, volunteer coordinator',why:'The season experience is fresh and clubs may be reviewing what worked, recognising volunteers and handing over responsibilities.',action:'Offer a 30-minute season debrief. Capture one thing to keep, one barrier to address and one improvement to plan for next season.',ask:'What helped members and families have a positive season, and what would you like to make easier next year?',followup:'Record the agreed priority and reconnect with the incoming committee at its preferred time.'},
  off:{audience:'President, committee, governance lead and relevant community partners',why:'There may be more room for policy, partnership and longer-term planning, but confirm volunteer availability rather than assuming the club is quiet.',action:'Offer a planning session to review club values, policies, partner arrangements and one achievable improvement for the next season.',ask:'What kind of club environment do you want to create, and what support would help you get there?',followup:'Agree a realistic timeline, identify an owner and offer a practical tool or connection.'}
 },
 topics:{
  general:{label:'Healthy club environments',action:'Use a club environment or wellbeing check-in to identify one practical improvement for members, families or volunteers.'},
  alcohol:{label:'Alcohol and safer club environments',action:'Offer the relevant Good Sports alcohol-management resource or a practical review of bar practices, promotion, event planning and safer social environments. Start with the club’s own goals and current arrangements.'},
  food:{label:'Healthy food environments',action:'Offer a canteen or event food-environment review. Identify one healthy option that could be made more visible, accessible or appealing, and discuss a local supplier or partner.'},
  children:{label:'Protecting children from marketing',action:'Offer a junior/family environment check. Map what children see on signage, uniforms, events and digital channels, then identify one practical way to strengthen positive influences.'}
 },
 adapt:{sport:'Use the selected sport and its local competition calendar to choose a realistic contact point, such as a committee meeting, training night, canteen shift or season handover.',crossCode:'For a cross-code view, prioritise clubs whose season is approaching or ending, then confirm the local calendar and preferred contact with each club.',regional:'Check the selected state’s local association, council and school calendar before proposing a date. Regional travel and volunteer availability may change the best contact method.'},
 note:'Planning prompts only. Confirm the club’s actual roles, current priorities and capacity before contacting or recommending an action.'
};
