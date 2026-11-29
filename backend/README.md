# Backend foundation

## Current state

The live planner is a static GitHub Pages application. Its source data is currently loaded from browser-side JavaScript files. There is no application API, database connection or server-side persistence in this repository yet.

This folder defines the target backend model. The SQL is a **reviewable schema draft**, not an applied Supabase migration. It must not be run against a database until the target project is confirmed and the security model is reviewed.

## Architecture direction

- **Supabase Postgres**: authoritative store for structured intelligence and coordinator-specific work.
- **Private `planner` schema**: shared reference data and coordinator records are not exposed directly to the browser.
- **GitHub repository**: versioned source definitions, migrations, validation and import tooling.
- **Future server-side API / Edge Functions**: controlled reads and writes; no service-role key in the browser.
- **GitHub Pages frontend**: remains a presentation client until the API and authentication layer are ready.

## Data domains

1. **Reference** — sports, regions, sources and season patterns.
2. **Organisations** — councils, state and regional sporting bodies, associations, clubs and providers.
3. **Participation** — programmes, inclusion focus, delivery details and verification.
4. **Opportunities** — grants, sponsorship, events, facilities and ground bookings, with status and review dates.
5. **Coordinator workspaces** — coordinator profiles, portfolios, assignments and engagement records.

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

## Safe implementation sequence

1. Confirm which existing Supabase project is intended for this planner. Do not assume the existing club-intelligence or Boundary projects are the same product.
2. Review the draft schema and coordinator access model.
3. Apply the schema to the confirmed project, enable and test RLS, and run Supabase security/performance advisors.
4. Build repeatable import/normalisation from the current JavaScript datasets.
5. Reconcile imported counts and source provenance against the live planner.
6. Add authenticated API endpoints and test role-based access.
7. Only then connect the frontend and introduce coordinator-specific views.

## Current schema file

- `planner-schema.sql` — initial relational model draft. It deliberately does not create public grants or RLS policies; those depend on the confirmed authentication and access model.
