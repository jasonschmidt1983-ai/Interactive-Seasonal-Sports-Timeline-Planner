import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const sandbox = { window: {} };
vm.runInNewContext(
  fs.readFileSync(new URL('../data/nsw-statewide-intelligence.js', import.meta.url), 'utf8'),
  sandbox,
  { filename: 'data/nsw-statewide-intelligence.js' }
);

const bodySandbox = { window: {} };
vm.runInNewContext(
  fs.readFileSync(new URL('../data/nsw-state-sporting-organisations.js', import.meta.url), 'utf8'),
  bodySandbox,
  { filename: 'data/nsw-state-sporting-organisations.js' }
);
const bodies = bodySandbox.window.GS_NSW_STATE_BODIES;
const bodiesSource = bodySandbox.window.GS_NSW_STATE_BODIES_SOURCE;
assert.ok(Array.isArray(bodies) && bodies.length > 0, 'Recognised NSW state body seed is required');
assert.ok(bodiesSource?.url && /^https?:\/\//.test(bodiesSource.url), 'State body source URL is required');
const bodyNames = bodies.map(body => body.name.toLowerCase().trim());
assert.equal(new Set(bodyNames).size, bodyNames.length, 'State body names must be unique');
for (const body of bodies) {
  assert.ok(body.name, 'State body name is required');
  assert.ok(Array.isArray(body.sports), `State body sport mapping must be an array: ${body.name}`);
}
const associationSandbox = { window: {} };
const clubSeedSandbox = { window: {} };
vm.runInNewContext(
  fs.readFileSync(new URL('../data/nsw-regional-associations.js', import.meta.url), 'utf8'),
  associationSandbox,
  { filename: 'data/nsw-regional-associations.js' }
);
vm.runInNewContext(
  fs.readFileSync(new URL('../data/nsw-club-directory-seed.js', import.meta.url), 'utf8'),
  clubSeedSandbox,
  { filename: 'data/nsw-club-directory-seed.js' }
);
const clubSeed = clubSeedSandbox.window.GS_NSW_CLUB_SEED;
const associations = associationSandbox.window.GS_NSW_ASSOCIATIONS;
const associationSources = associationSandbox.window.GS_NSW_ASSOCIATION_SOURCES;
assert.ok(Array.isArray(associations) && associations.length >= 60, 'Regional association seed is incomplete');
assert.ok(Array.isArray(associationSources) && associationSources.length >= 2, 'Association source records are required');
assert.ok(Array.isArray(clubSeed) && clubSeed.length >= 30, 'Club directory seed is incomplete');
assert.ok(clubSeed.every(club => club.source && club.parent && club.region && club.sport === 'Soccer'), 'Club seed records need source, parent, region and sport');
assert.equal(new Set(clubSeed.map(club => club.name.toLowerCase())).size, clubSeed.length, 'Club seed names must be unique');
const associationKeys = associations.map(row => `${row.sport}:${row.name.toLowerCase().trim()}`);
assert.equal(new Set(associationKeys).size, associationKeys.length, 'Association names must be unique within each sport');
const regionNames = new Set(sandbox.window.GS_NSW_STATEWIDE.regions.map(region => region.name));
const recognisedBodyNames = new Set(bodies.map(body => body.name));
for (const association of associations) {
  assert.ok(association.name && association.parent && association.sport, 'Association identity and parent are required');
  assert.ok(['regional_association','local_association'].includes(association.organisation_type), `Invalid association type: ${association.name}`);
  assert.ok(regionNames.has(association.region), `Unknown planning region: ${association.name} / ${association.region}`);
  assert.ok(recognisedBodyNames.has(association.parent), `Unknown state sporting body parent: ${association.name} / ${association.parent}`);
}
const data = sandbox.window.GS_NSW_STATEWIDE;
assert.ok(data, 'GS_NSW_STATEWIDE must be defined');
assert.equal(data.councilCount, 128, 'Declared NSW council count should remain 128');
assert.equal(data.councils.length, data.councilCount, 'Council records must reconcile to declared count');

assert.ok(regionNames.size > 0, 'At least one NSW planning region is required');
for (const council of data.councils) {
  assert.ok(council.name, 'Every council needs a name');
  assert.ok(council.url && /^https?:\/\//.test(council.url), `Council URL missing/invalid: ${council.name}`);
  assert.ok(regionNames.has(council.region), `Unknown council region: ${council.name} -> ${council.region}`);
}
const councilKeys = data.councils.map(c => c.name.toLowerCase().trim());
assert.equal(new Set(councilKeys).size, councilKeys.length, 'Council names must be unique');

for (const item of data.councilIntelligence ?? []) {
  assert.ok(item.council, 'Council intelligence record needs a council');
  assert.ok(item.region && regionNames.has(item.region), `Unknown intelligence region: ${item.council}`);
  assert.ok(item.url && /^https?:\/\//.test(item.url), `Council intelligence URL missing/invalid: ${item.council}`);
}

const clubNames = new Set();
for (const club of data.clubDirectory ?? []) {
  assert.ok(club.name, 'Inclusive programme needs an organisation name');
  assert.ok(club.sport, `Sport missing for ${club.name}`);
  assert.ok(club.region && regionNames.has(club.region), `Unknown club region: ${club.name} -> ${club.region}`);
  assert.ok(club.source || club.contactSource, `Source provenance missing for ${club.name}`);
  const key = club.name.toLowerCase().trim();
  assert.ok(!clubNames.has(key), `Duplicate inclusive programme name: ${club.name}`);
  clubNames.add(key);
}

for (const source of data.sources ?? []) {
  assert.ok(source.name, 'Source directory entry needs a name');
  assert.ok(source.url && /^https?:\/\//.test(source.url), `Source URL missing/invalid: ${source.name}`);
}

for (const competition of data.competitionCalendar ?? []) {
  assert.ok(competition.sport && competition.competition, 'Competition entry needs sport and competition name');
  assert.ok(competition.url && /^https?:\/\//.test(competition.url), `Competition URL missing/invalid: ${competition.competition}`);
}

console.log(JSON.stringify({
  status: 'passed',
  regions: data.regions.length,
  councils: data.councils.length,
  councilPathways: data.councilIntelligence?.length ?? 0,
  inclusiveProgrammes: data.clubDirectory?.length ?? 0,
  competitionSignals: data.competitionCalendar?.length ?? 0,
  sourceLinks: data.sources?.length ?? 0,
  recognisedStateBodies: bodies.length,
  regionalAssociations: associations.length,
  clubDirectorySeed: clubSeed.length,
  associationSources: associationSources.length
}, null, 2));
