# Backend foundation

## Current state

The live planner is a static GitHub Pages application. Its source data is currently loaded from browser-side JavaScript files. There is no application API, database connection or server-side persistence in this repository yet.

This folder defines the target backend model. The SQL is a **reviewable schema draft**, not an applied Supabase migration. It must not be run against a database until the target project is confirmed and the security model is reviewed.

## Architecture direction

- **Independent product boundary (current decision)**: this planner has its own database, schema, authentication and deployment lifecycle. It will not connect to the existing sporting club intelligence database or Boundary at this stage. Those projects remain untouched.
- **Future interoperability**: retain stable slugs, source provenance and external-reference mappings so selected records can be reconciled or exchanged later. This is a future option, not a current dependency.

- **Supabase Postgres**: authoritative store for structured intelligence and coordinator-specific work.
- **Private `planner` schema**: shared reference data and coordinator records are not exposed directly to the browser.
- **GitHub repository**: versioned source definitions, migrations, validation and import tooling.
- **Future server-side API / Edge Functions**: controlled reads and writes; no service-role key in the browser.
- **GitHub Pages frontend**: remains a presentation client until the API and authentication layer are ready.

## Data domains

1. **Reference** — sports, regions, sources and season patterns.
2. **Organisations** — councils, state and regional sporting bodies, associations, clubs and providers.
3. **Sporting system** — recognised NSW state sporting bodies and curated sport-to-body relationships, with regional associations and local associations as the next research layer.
4. **Participation** — programmes, inclusion focus, delivery details and verification.
5. **Opportunities** — grants, sponsorship, events, facilities and ground bookings, with status and review dates.
6. **Coordinator workspaces** — coordinator profiles, portfolios, assignments and engagement records.

## Coordinator-specific responsibility model

Shared intelligence is stored once. A coordinator's assigned responsibilities are stored separately in `coordinator_assignments`, with optional links to a portfolio, sport, region or council and a plain-language `assignment_reason`. Engagement records are owned by a coordinator. This allows the future interface to show only the work relevant to that coordinator without duplicating the underlying club, sport or funding records.

## Data quality rules

- Every source-backed record should retain its source and last checked date.
- Keep source authority distinct from verification status.
- Do not treat discovery directories as proof that a club or programme is currently operating.
- Do not treat indicative season patterns as official fixtures.
- Use explicit statuses for open, closed, ongoing and unverified opportunities.
- Preserve historical records; mark inactive rather than deleting useful provenance.
- Review dates should drive future refresh queues.

## Repeatable data export pipeline

The repository now contains a version-controlled export and validation pipeline. The recognised NSW state-body seed is based on the NSW Government's current recognised SSO/SSOD directory; it is a starting point for entity resolution, not a full association map.

- `scripts/export-planner-data.mjs` reads the current wheel catalogue, NSW/coordinator datasets and recognised NSW state sporting body seed.
- It creates deterministic UUIDs from stable entity keys, so repeated exports preserve record identifiers while the source key remains stable.
- It writes normalized JSON files to `backend/generated/` for sports, regions, sources, councils, organisations, sport-to-organisation links, sport-to-discovery-source links, programmes, season patterns, council opportunities and competitions.
- The current recognised state-body seed includes 99 NSW organisation entries from the official recognition directory. Their public website/contact fields are left blank unless directly verified; sport links are curated discovery relationships, not a claim of exclusive governing authority.
- The first versioned SQL migration is stored in `supabase/migrations/20261130000000_initial_planner_schema.sql` and mirrors the reviewable schema draft.
- `scripts/validate-planner-export.mjs` checks record counts, duplicate IDs, required fields and relationships between generated entities.
- GitHub Actions runs the export and relational validation on each push. Generated files are build artefacts and are not committed as hand-maintained source data.

The export is a preparation step only. It does not connect to or write to Supabase. Season wheel spans are exported as indicative national patterns (`AU`); NSW programme, council and competition records retain their NSW jurisdiction. Dates and programme availability remain subject to source confirmation.

## Import safety

- The first database import should be a dry-run report, not an automatic write.
- Import batches must record source snapshot date, schema version, source commit, counts and outcome.
- Stable source URLs and deterministic IDs support repeatability, but uncertain organisation matches must remain unresolved rather than being merged.
- Coordinator engagement notes and assignments are not part of the public intelligence export.

## Safe implementation sequence

1. Provision a dedicated Supabase project for this planner, separate from the existing club-intelligence and Boundary projects.
2. Review the draft schema and coordinator access model.
3. Apply the schema to the dedicated project, enable and test RLS, and run Supabase security/performance advisors.
4. Build repeatable import/normalisation from the current JavaScript datasets.
5. Reconcile imported counts and source provenance against the live planner.
6. Add authenticated API endpoints and test role-based access.
7. Only then connect the frontend and introduce coordinator-specific views.

## Current schema file

- `planner-schema.sql` — initial relational model draft. It deliberately does not create public grants or RLS policies; those depend on the confirmed authentication and access model.


## NSW club directory seed

- An initial 38 distinct soccer clubs have been seeded from the Football NSW public clubs directory. This is a state-competition directory sample, not a complete grassroots club register.
- Each club is linked to Football NSW as a directory-listed parent only. Local association affiliation, council area, home ground, community registration pathways and club contacts are intentionally not inferred.
- The exporter emits the club records as organisations, sport links and sourced hierarchy relationships. Future enrichment should use local association finders and verify community participation details before expanding the directory.
