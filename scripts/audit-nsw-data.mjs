import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const sandbox = { window: {} };
vm.runInNewContext(
  fs.readFileSync(new URL('../data/nsw-statewide-intelligence.js', import.meta.url), 'utf8'),
  sandbox,
  { filename: 'data/nsw-statewide-intelligence.js' }
);

const data = sandbox.window.GS_NSW_STATEWIDE;
assert.ok(data, 'GS_NSW_STATEWIDE must be defined');
assert.equal(data.councilCount, 128, 'Declared NSW council count should remain 128');
assert.equal(data.councils.length, data.councilCount, 'Council records must reconcile to declared count');

const regionNames = new Set(data.regions.map(region => region.name));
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
  sourceLinks: data.sources?.length ?? 0
}, null, 2));
