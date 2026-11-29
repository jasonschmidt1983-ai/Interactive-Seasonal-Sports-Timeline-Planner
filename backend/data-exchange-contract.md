# Data exchange contract

## Purpose

This document defines how the season planner can exchange selected records with another system in the future without sharing a database today.

## Current boundary

- The season planner owns its own future Supabase project and data lifecycle.
- The existing sporting club intelligence project and Boundary are separate products.
- No database links, shared credentials, cross-project queries or automatic synchronisation are configured.
- The planner remains usable if the other projects are unavailable.

## Stable identity

Use these identifiers for internal records:

- Sports: stable lowercase `slug` (for example, `rugby-league`).
- Regions: jurisdiction plus planning-region name.
- Organisations: internal UUID plus a stable source reference where available.
- Programmes and opportunities: internal UUID plus source URL and source record identifier where available.
- Sources: canonical source URL.

Names, email addresses, phone numbers and URLs are attributes, not reliable primary identifiers.

## Future external references

The optional `planner.external_references` table maps a planner record to an identifier in another system. It is intentionally inert: it does not create a connection, sync records, or grant another system access.

Every future exchange must specify:
1. Which system owns the source record.
2. Which fields may be shared.
3. How duplicates and changed records are resolved.
4. How inactive/deleted records are represented.
5. Who approves and monitors the exchange.
6. Whether personal contact data is permitted to move.

## Export shape

A future exchange should use versioned JSON with:
- `schema_version`
- `exported_at`
- `source_system`
- `records` grouped by entity type
- each record's stable identifier, source URL, verification status and checked date.

Never export coordinator engagement notes, private user details or authentication data by default.

## Compatibility principles

- Prefer additive schema changes.
- Preserve original source identifiers and provenance.
- Do not silently merge organisations based on name alone.
- Use explicit match review for uncertain duplicates.
- Keep coordinator assignments and engagement history local to this planner unless separately authorised.
