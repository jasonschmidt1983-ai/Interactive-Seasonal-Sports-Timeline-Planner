import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'backend', 'generated');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const nswSandbox = { window: {} };
const coordSandbox = { window: {} };
const bodySandbox = { window: {} };
const associationSandbox = { window: {} };
const clubSeedSandbox = { window: {} };

vm.runInNewContext(fs.readFileSync(path.join(root, 'data/nsw-statewide-intelligence.js'), 'utf8'), nswSandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/coordinator-intelligence.js'), 'utf8'), coordSandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/nsw-state-sporting-organisations.js'), 'utf8'), bodySandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/nsw-regional-associations.js'), 'utf8'), associationSandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/nsw-club-directory-seed.js'), 'utf8'), clubSeedSandbox);

function assignedExpression(source, assignment, opening) {
  const start = source.indexOf(assignment);
  if (start < 0) throw new Error(`Could not find ${assignment}`);
  const begin = source.indexOf(opening, start + assignment.length);
  if (begin < 0) throw new Error(`Could not find expression for ${assignment}`);
  const close = opening === '[' ? ']' : '}';
  let depth = 0, quote = null, escaped = false;
  for (let i = begin; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === '\\\\') escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === opening) depth++;
    if (ch === close && --depth === 0) return source.slice(begin, i + 1);
  }
  throw new Error(`Unclosed expression for ${assignment}`);
}

function inlineValue(name, opener) {
  const expr = assignedExpression(html, `const ${name}`, opener);
  return vm.runInNewContext(`(${expr})`, { window: coordSandbox.window });
}
function stableId(namespace, key) {
  const hex = crypto.createHash('sha256').update(`${namespace}:${String(key).trim().toLowerCase()}`).digest('hex').slice(0, 32).split('');
  hex[12] = '8'; // UUIDv8: deterministic application-defined identifier.
  hex[16] = ((parseInt(hex[16], 16) & 3) | 8).toString(16);
  const h = hex.join('');
  return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
}
function slug(value) {
  return String(value ?? '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function councilMatchKey(value) {
  return String(value ?? '').toLowerCase()
    .replace(/\b(city of|city|shire of|shire|regional|council|municipality|the)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}
function write(name, rows) {
  fs.writeFileSync(path.join(outDir, name), JSON.stringify(rows, null, 2) + '\n');
  return rows.length;
}

const nsw = nswSandbox.window.GS_NSW_STATEWIDE;
const coord = coordSandbox.window;
const stateBodies = bodySandbox.window.GS_NSW_STATE_BODIES || [];
const stateBodiesSource = bodySandbox.window.GS_NSW_STATE_BODIES_SOURCE;
const associations = associationSandbox.window.GS_NSW_ASSOCIATIONS || [];
const associationSources = associationSandbox.window.GS_NSW_ASSOCIATION_SOURCES || [];
const clubSeed = clubSeedSandbox.window.GS_NSW_CLUB_SEED || [];
const clubSeedSources = clubSeedSandbox.window.GS_NSW_CLUB_SOURCES || [];
const coreSports = inlineValue('sports', '[');
const seasonContext = inlineValue('sportSeasonContext', '{');
const allSports = [...coreSports, ...(coord.GS_ADDITIONAL_SPORTS || [])];
for (const body of stateBodies) for (const sportName of body.sports || []) allSports.push({code:sportName,category:'state-body-sport',spans:[]});
const sportsBySlug = new Map();
for (const sport of allSports) {
  const key = slug(sport.code);
  if (!sportsBySlug.has(key)) sportsBySlug.set(key, {
    id: stableId('sport', key), slug: key, name: sport.code,
    category: sport.category || 'uncategorised',
    description: seasonContext[sport.code] || coord.GS_SPORT_SEASON_CONTEXT?.[sport.code] || null,
    is_active: true
  });
}

for (const item of [...(nsw.clubDirectory || []), ...(nsw.competitionCalendar || [])]) {
  if (!item.sport) continue;
  const key = slug(item.sport);
  if (!sportsBySlug.has(key)) sportsBySlug.set(key, {
    id:stableId('sport',key), slug:key, name:item.sport,
    category:'community-programme', description:null, is_active:true
  });
}

const regions = (nsw.regions || []).map(region => ({
  id: stableId('region', `NSW:${region.name}`),
  jurisdiction_code: 'NSW', name: region.name,
  description: region.description || null, is_planning_grouping: true
}));

const sourceMap = new Map();
function addSource({name, url, type='community_directory', jurisdiction='NSW', authority='secondary', checked=null, notes=null}) {
  if (!url || !/^https?:\/\//i.test(url)) return null;
  const key = url.trim();
  if (!sourceMap.has(key)) sourceMap.set(key, {
    id: stableId('source', key), source_name: name || key,
    source_type: type, source_url: key, jurisdiction_code: jurisdiction,
    authority_level: authority, checked_at: checked || nsw.checked || null,
    next_review_at: null, source_status: 'active', notes
  });
  return sourceMap.get(key).id;
}

addSource({name:stateBodiesSource?.name,url:stateBodiesSource?.url,type:'state_sporting_organisation',authority:'primary',checked:stateBodiesSource?.checked,notes:'Official NSW recognised state sporting body list.'});
for (const source of associationSources) addSource({name:source.name,url:source.url,type:'association',authority:'primary',checked:source.checked,notes:'Official state-body association listing; local coverage and affiliation should be reconfirmed.'});
for (const source of nsw.sources || []) addSource({
  name: source.name, url: source.url,
  type: /government|council|school sport/i.test(source.type || '') ? 'government' : 'community_directory',
  authority: /government|official/i.test(source.name || '') ? 'primary' : 'secondary',
  notes: source.detail || source.status || null
});
for (const council of nsw.councils || []) addSource({
  name: 'NSW Office of Local Government directory — ' + council.name,
  url: council.url, type: 'government', authority: 'primary',
  notes: council.recordStatus || null
});
for (const source of clubSeedSources) addSource({name:source.name,url:source.url,type:'club_directory',authority:'primary',checked:source.checked,notes:'State sporting body club directory; directory listing is not evidence of community registration availability.'});
for (const club of nsw.clubDirectory || []) {
  addSource({name:club.contactSource || club.source || club.name,url:club.contactSourceUrl || club.url,type:'club',authority:'secondary',checked:club.lastChecked,notes:club.verification || null});
}
for (const record of nsw.councilIntelligence || []) addSource({
  name: record.type || record.council, url: record.url, type:'government',
  authority:'primary', checked:record.lastChecked, notes:record.detail || record.status || null
});
for (const guidance of Object.values(coord.GS_REGIONAL_GUIDANCE || {})) addSource({
  name:'Regional sport season guidance',url:guidance.source,type:'government',authority:'primary',notes:guidance.summary
});

const sourceIdForUrl = url => sourceMap.get(url)?.id || null;
const sourceSportMap = new Map();
function linkSourceToSport(sportName, sourceUrl, relationshipType, notes=null) {
  const sourceId = sourceIdForUrl(sourceUrl);
  const sportId = stableId('sport', slug(sportName));
  if (!sourceId || !sportsBySlug.has(slug(sportName))) return;
  const key = `${sportId}:${sourceId}:${relationshipType}`;
  sourceSportMap.set(key, {sport_id:sportId, source_id:sourceId, relationship_type:relationshipType, notes});
}
for (const source of nsw.sources || []) {
  const label = String(source.name || '');
  if (/football.*clubs directory|football.*player hub/i.test(label)) linkSourceToSport('Soccer',source.url,'club_finder',source.detail || null);
  if (/cricket.*play cricket|cricket.*all abilities/i.test(label)) linkSourceToSport('Cricket',source.url,'club_finder',source.detail || null);
  if (/athletics.*find a club|athletics.*event calendar/i.test(label)) linkSourceToSport('Athletics',source.url,/calendar/i.test(label)?'competition_calendar':'club_finder',source.detail || null);
}
for (const body of stateBodies) for (const sportName of body.sports || []) {
  linkSourceToSport(sportName,stateBodiesSource?.url,'recognition_directory','NSW Government recognised state sporting body listing.');
}

const councils = (nsw.councils || []).map(c => ({
  id: stableId('council', `NSW:${c.name}`),
  jurisdiction_code:'NSW', name:c.name,
  region_id: stableId('region', `NSW:${c.region}`),
  official_url:c.url || null, source_id:sourceIdForUrl(c.url),
  pathway_status: /individually verified/i.test(c.recordStatus || '') ? 'verified_pathway' : 'discovery_only',
  checked_at: nsw.checked || null, notes:c.recordStatus || null
}));

const organisations = councils.map(c => ({
  id:c.id, name:c.name, organisation_type:'council',
  jurisdiction_code:'NSW', region_id:c.region_id, council_id:c.id,
  locality:null, postcode:null, website_url:c.official_url,
  public_contact_name:null, public_contact_email:null, public_contact_phone:null,
  source_id:c.source_id, verification_status:'partially_verified',
  checked_at:nsw.checked || null, notes:c.notes
}));
const clubDirectorySourceId = sourceIdForUrl(clubSeedSources[0]?.url);
for (const club of clubSeed) {
  const orgId = stableId('organisation', `NSW:${club.name}`);
  const regionId = stableId('region', `NSW:${club.region}`);
  organisations.push({
    id:orgId,name:club.name,organisation_type:'club',jurisdiction_code:'NSW',
    region_id:regionId,council_id:null,locality:null,postcode:null,website_url:null,
    public_contact_name:null,public_contact_email:null,public_contact_phone:null,
    source_id:clubDirectorySourceId,verification_status:'directory_listed',
    checked_at:'2026-11-30',notes:club.notes
  });
  sportOrganisationRows.push({
    sport_id:stableId('sport',slug(club.sport)),organisation_id:orgId,
    relationship_type:'participates'
  });
  organisationRelationshipRows.push({
    parent_organisation_id:stableId('organisation',`NSW:${club.parent}`),
    child_organisation_id:orgId,relationship_type:'listed_under',
    source_id:clubDirectorySourceId,checked_at:'2026-11-30',
    notes:'Listed in the state body club directory. Formal local association affiliation has not been verified.'
  });
}
const programmes = [];
const sportOrganisationRows = [];
const organisationRelationshipRows = [];
const stateBodySourceId = sourceIdForUrl(stateBodiesSource?.url);
for (const body of stateBodies) {
  const orgId = stableId('organisation', `NSW:${body.name}`);
  organisations.push({
    id:orgId, name:body.name, organisation_type:'state_body',
    jurisdiction_code:'NSW', region_id:null, council_id:null,
    locality:null, postcode:null, website_url:null,
    public_contact_name:null, public_contact_email:null, public_contact_phone:null,
    source_id:stateBodySourceId, verification_status:'partially_verified',
    checked_at:stateBodiesSource?.checked || null, notes:body.recognition || null
  });
  for (const sportName of body.sports || []) sportOrganisationRows.push({
    sport_id:stableId('sport',slug(sportName)),
    organisation_id:orgId, relationship_type:'coordinates'
  });
}
const associationSourceBySport = new Map(associationSources.map(source => [source.sport,source]));
for (const association of associations) {
  const orgId = stableId('organisation', `NSW:${association.name}`);
  const source = associationSourceBySport.get(association.sport);
  const sourceId = sourceIdForUrl(source?.url);
  const regionId = association.region ? stableId('region', `NSW:${association.region}`) : null;
  organisations.push({
    id:orgId, name:association.name, organisation_type:association.organisation_type,
    jurisdiction_code:'NSW', region_id:regionId, council_id:null,
    locality:null, postcode:null, website_url:null,
    public_contact_name:null, public_contact_email:null, public_contact_phone:null,
    source_id:sourceId, verification_status:'partially_verified',
    checked_at:source?.checked || nsw.checked || null,
    notes:'Listed by the state sporting body. Planner region is indicative; association boundaries and club coverage require direct confirmation.'
  });
  sportOrganisationRows.push({
    sport_id:stableId('sport',slug(association.sport)),
    organisation_id:orgId, relationship_type:'coordinates'
  });
  const parentId = stableId('organisation', `NSW:${association.parent}`);
  organisationRelationshipRows.push({
    parent_organisation_id:parentId,
    child_organisation_id:orgId,
    relationship_type:'listed_under',
    source_id:sourceId,
    checked_at:source?.checked || nsw.checked || null,
    notes:'Parent relationship inferred from the official state-body association directory; confirm formal affiliation and governance structure.'
  });
}
for (const club of nsw.clubDirectory || []) {
  const orgId = stableId('organisation', `NSW:${club.name}`);
  const regionId = stableId('region', `NSW:${club.region}`);
  const sourceId = sourceIdForUrl(club.contactSourceUrl || club.url);
  organisations.push({
    id:orgId, name:club.name, organisation_type:'club',
    jurisdiction_code:'NSW', region_id:regionId, council_id:null,
    locality:club.area || null, postcode:null, website_url:club.url || null,
    public_contact_name:club.contactName || null,
    public_contact_email:club.contactEmail || null,
    public_contact_phone:club.contactPhone || null,
    source_id:sourceId,
    verification_status: club.contactName || club.contactEmail || club.contactPhone ? 'partially_verified' : 'unverified',
    checked_at:club.lastChecked || null, notes:club.verification || null
  });
  sportOrganisationRows.push({
    sport_id:stableId('sport', slug(club.sport)),
    organisation_id:orgId, relationship_type:'delivers'
  });
  programmes.push({
    id:stableId('programme', `NSW:${club.name}:${club.program || club.sport}`),
    organisation_id:orgId,
    sport_id:stableId('sport', slug(club.sport)),
    name:club.program || club.name,
    programme_type:'inclusive_participation',
    participant_groups:club.participants ? [club.participants] : [],
    inclusion_focus:club.focus ? [club.focus] : [],
    age_range:club.participants || null,
    venue:club.venue || null, locality:club.area || null,
    schedule_text:club.session || null, cost_text:club.cost || null,
    accepting_enquiries:null, source_id:sourceId,
    verification_status:club.contactName || club.contactEmail ? 'partially_verified' : 'unverified',
    checked_at:club.lastChecked || null, next_review_at:null,
    notes:[club.verification,club.seasonNote].filter(Boolean).join(' ')
  });
}

const seasonPatterns = [];
for (const sport of allSports) {
  for (const [phase, start, end] of sport.spans || []) {
    seasonPatterns.push({
      id:stableId('season-pattern', `NSW:${sport.code}:${phase}:${start}:${end}`),
      sport_id:stableId('sport', slug(sport.code)),
      jurisdiction_code:'AU', region_id:null, phase,
      start_month:start, end_month:end, confidence:'indicative',
      season_year:null, source_id:null,
      notes:'Indicative planning pattern only; validate against local association fixtures.',
      checked_at:nsw.checked || null
    });
  }
}

const opportunities = [];
for (const item of nsw.councilIntelligence || []) {
  const councilMatches = (nsw.councils || []).filter(c => councilMatchKey(c.name) === councilMatchKey(item.council));
  const councilSource = councilMatches.length === 1 ? councilMatches[0] : null;
  const council = councilSource ? councils.find(c => c.name === councilSource.name) : null;
  const textStatus = String(item.status || '');
  const status = /closed/i.test(textStatus) ? 'closed' :
    /open/i.test(textStatus) ? 'open' :
    /next|upcoming|expected/i.test(textStatus) ? 'upcoming' :
    /year.round|ongoing|all year/i.test(textStatus) ? 'ongoing' : 'needs_review';
  const kindText = String(item.type || '');
  const opportunityType = /grant|fund/i.test(kindText) ? 'grant' :
    /facility|infrastructure|capital|ground|booking/i.test(kindText) ? 'facility' :
    /event/i.test(kindText) ? 'event' : 'other';
  opportunities.push({
    id:stableId('opportunity', `NSW:${item.council}:${item.type || item.url}`),
    title:`${item.council} — ${item.type || 'Council sport pathway'}`,
    opportunity_type:opportunityType,
    provider_organisation_id:council?.id || null,
    council_id:council?.id || null,
    region_id:stableId('region', `NSW:${item.region}`),
    jurisdiction_code:'NSW', amount_min:null, amount_max:null,
    opens_on:null, closes_on:null, status,
    official_url:item.grantsUrl || item.url || null,
    eligibility_summary:item.detail || null,
    source_id:sourceIdForUrl(item.grantsUrl || item.url),
    checked_at:item.lastChecked || nsw.checked || null,
    next_review_at:null
  });
}

function isoDate(value) {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.valueOf()) ? null : parsed.toISOString().slice(0,10);
}
function competitionStatus(value) {
  const text = String(value || '').toLowerCase();
  if (text.includes('in season')) return 'in_season';
  if (text.includes('upcoming')) return 'upcoming';
  if (text.includes('complete') || text.includes('finished')) return 'completed';
  if (text.includes('year-round') || text.includes('ongoing')) return 'ongoing';
  return 'needs_review';
}
const competitions = (nsw.competitionCalendar || []).map(item => ({
  id:stableId('competition', `NSW:${item.sport}:${item.competition}`),
  sport_id:stableId('sport', slug(item.sport)),
  name:item.competition, region_id:null, locality:item.area || null,
  starts_on:isoDate(item.start), ends_on:isoDate(item.end),
  date_label:[item.start,item.end].filter(Boolean).join(' to ') || null,
  status:competitionStatus(item.status), official_url:item.url || null,
  source_id:sourceIdForUrl(item.url), notes:item.detail || null,
  checked_at:nsw.checked || null
}));

fs.mkdirSync(outDir, {recursive:true});
const counts = {
  sports:write('sports.json',[...sportsBySlug.values()]),
  regions:write('regions.json',regions),
  sources:write('sources.json',[...sourceMap.values()]),
  councils:write('councils.json',councils),
  organisations:write('organisations.json',organisations),
  sport_organisations:write('sport-organisations.json',sportOrganisationRows),
  organisation_relationships:write('organisation-relationships.json',organisationRelationshipRows),
  sport_sources:write('sport-sources.json',[...sourceSportMap.values()]),
  programmes:write('programmes.json',programmes),
  season_patterns:write('season-patterns.json',seasonPatterns),
  opportunities:write('opportunities.json',opportunities),
  competitions:write('competitions.json',competitions)
};
const manifest = {
  schema_version:'1.0.0',
  generated_at:new Date().toISOString(),
  source_commit:process.env.GITHUB_SHA || null,
  source_snapshot_date:nsw.checked || null,
  source_files:['index.html','data/coordinator-intelligence.js','data/nsw-statewide-intelligence.js','data/nsw-state-sporting-organisations.js','data/nsw-regional-associations.js','data/nsw-club-directory-seed.js'],
  counts,
  relationship_coverage:{
    council_pathways_linked_to_council:opportunities.filter(item => item.council_id).length,
    council_pathways_unmatched:opportunities.filter(item => !item.council_id).length,
    programmes_with_source:programmes.filter(item => item.source_id).length,
    organisations_with_source:organisations.filter(item => item.source_id).length,
    state_body_records:stateBodies.length,
    regional_association_records:associations.length,
    club_directory_seed_records:clubSeed.length,
    parent_links:organisationRelationshipRows.length
  },
  notes:[
    'Generated from version-controlled source datasets; do not edit generated JSON by hand.',
    'Season patterns are indicative planning guidance, not official fixtures.',
    'A null council relationship means no exact council-name match was established.',
    'Programme and opportunity availability must be confirmed with the original source.'
  ]
};
fs.writeFileSync(path.join(outDir,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify(manifest,null,2));
