import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'backend', 'generated');
const load = name => JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'));
const manifest = load('manifest.json');
const files = {
  sports:load('sports.json'),
  regions:load('regions.json'),
  sources:load('sources.json'),
  councils:load('councils.json'),
  organisations:load('organisations.json'),
  sport_organisations:load('sport-organisations.json'),
  organisation_relationships:load('organisation-relationships.json'),
  sport_sources:load('sport-sources.json'),
  programmes:load('programmes.json'),
  season_patterns:load('season-patterns.json'),
  opportunities:load('opportunities.json'),
  competitions:load('competitions.json')
};
const ids = rows => new Set(rows.map(row => row.id));
for (const [name, rows] of Object.entries(files)) {
  assert.ok(Array.isArray(rows), `${name} must be an array`);
  const keys = rows.map(row => row.id ?? `${row.sport_id ?? row.parent_organisation_id}:${row.organisation_id ?? row.child_organisation_id ?? row.source_id}:${row.relationship_type}`);
  assert.equal(new Set(keys).size, rows.length, `${name} contains duplicate keys`);
  assert.equal(manifest.counts[name], rows.length, `${name} manifest count mismatch`);
}
const sportIds=ids(files.sports), regionIds=ids(files.regions), sourceIds=ids(files.sources);
const councilIds=ids(files.councils), organisationIds=ids(files.organisations);
for (const sport of files.sports) {
  assert.ok(sport.slug && sport.name, 'Sport slug/name required');
}
for (const council of files.councils) {
  assert.ok(regionIds.has(council.region_id), `Council region missing: ${council.name}`);
  assert.ok(council.official_url, `Council URL missing: ${council.name}`);
}
for (const org of files.organisations) {
  assert.ok(org.name && org.organisation_type, 'Organisation name/type required');
  if (org.region_id) assert.ok(regionIds.has(org.region_id), `Organisation region missing: ${org.name}`);
  if (org.council_id) assert.ok(councilIds.has(org.council_id), `Organisation council missing: ${org.name}`);
  if (org.source_id) assert.ok(sourceIds.has(org.source_id), `Organisation source missing: ${org.name}`);
}
for (const link of files.sport_sources) {
  assert.ok(sportIds.has(link.sport_id), 'Sport-source sport missing');
  assert.ok(sourceIds.has(link.source_id), 'Sport-source source missing');
  assert.ok(['official_directory','club_finder','competition_calendar','recognition_directory','guidance'].includes(link.relationship_type), 'Invalid sport-source relationship');
}
for (const relationship of files.organisation_relationships) {
  assert.ok(organisationIds.has(relationship.parent_organisation_id), 'Organisation hierarchy parent missing');
  assert.ok(organisationIds.has(relationship.child_organisation_id), 'Organisation hierarchy child missing');
  assert.notEqual(relationship.parent_organisation_id, relationship.child_organisation_id, 'Organisation cannot parent itself');
  if (relationship.source_id) assert.ok(sourceIds.has(relationship.source_id), 'Organisation hierarchy source missing');
  assert.ok(['listed_under','governs','coordinates','affiliates','administers','supports'].includes(relationship.relationship_type), 'Invalid organisation hierarchy relationship');
}
for (const link of files.sport_organisations) {
  assert.ok(sportIds.has(link.sport_id), 'Sport-organisation sport missing');
  assert.ok(organisationIds.has(link.organisation_id), 'Sport-organisation record missing');
  assert.ok(['governs','coordinates','affiliates','delivers','supports','funds'].includes(link.relationship_type), 'Invalid sport-organisation relationship');
}
for (const programme of files.programmes) {
  assert.ok(organisationIds.has(programme.organisation_id), `Programme organisation missing: ${programme.name}`);
  assert.ok(sportIds.has(programme.sport_id), `Programme sport missing: ${programme.name}`);
  if (programme.source_id) assert.ok(sourceIds.has(programme.source_id), `Programme source missing: ${programme.name}`);
}
for (const pattern of files.season_patterns) {
  assert.ok(sportIds.has(pattern.sport_id), 'Season pattern sport missing');
  assert.ok(pattern.start_month >= 0 && pattern.start_month <= 11, 'Season start month out of range');
  assert.ok(pattern.end_month >= 1 && pattern.end_month <= 12, 'Season end month out of range');
  assert.ok(pattern.end_month > pattern.start_month, 'Season span must be forward-moving');
}
for (const opportunity of files.opportunities) {
  if (opportunity.council_id) assert.ok(councilIds.has(opportunity.council_id), `Opportunity council missing: ${opportunity.title}`);
  if (opportunity.provider_organisation_id) assert.ok(organisationIds.has(opportunity.provider_organisation_id), `Opportunity provider missing: ${opportunity.title}`);
  if (opportunity.region_id) assert.ok(regionIds.has(opportunity.region_id), `Opportunity region missing: ${opportunity.title}`);
  if (opportunity.source_id) assert.ok(sourceIds.has(opportunity.source_id), `Opportunity source missing: ${opportunity.title}`);
}
for (const competition of files.competitions) {
  assert.ok(sportIds.has(competition.sport_id), `Competition sport missing: ${competition.name}`);
  assert.ok(['upcoming','in_season','completed','ongoing','needs_review'].includes(competition.status), 'Invalid competition status');
  if (competition.source_id) assert.ok(sourceIds.has(competition.source_id), `Competition source missing: ${competition.name}`);
}
console.log(JSON.stringify({
  status:'passed',
  generatedAt:manifest.generated_at,
  sourceSnapshotDate:manifest.source_snapshot_date,
  counts:manifest.counts,
  relationalChecks:'passed'
},null,2));
