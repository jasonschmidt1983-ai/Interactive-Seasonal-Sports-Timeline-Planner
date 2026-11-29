-- Initial independent season planner schema.
-- Review and apply only to the dedicated planner Supabase project.
-- Good Sports Season Intelligence Planner
-- Reference schema draft. Not yet applied to a Supabase project.
-- All tables are placed in a private schema; expose only through reviewed API/RPC
-- endpoints after the target Supabase project and coordinator access model are confirmed.

create schema if not exists planner;

create table if not exists planner.sources (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  source_type text not null check (source_type in ('government','state_sporting_organisation','association','club','community_directory','research','internal')),
  source_url text not null,
  jurisdiction_code text,
  authority_level text not null default 'secondary' check (authority_level in ('primary','secondary','discovery')),
  checked_at date,
  next_review_at date,
  source_status text not null default 'active' check (source_status in ('active','inactive','needs_review')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (source_url)
);

create table if not exists planner.sports (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null unique,
  category text not null,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists planner.regions (
  id uuid primary key default gen_random_uuid(),
  jurisdiction_code text not null,
  name text not null,
  description text,
  is_planning_grouping boolean not null default true,
  created_at timestamptz not null default now(),
  unique (jurisdiction_code, name)
);

create table if not exists planner.season_patterns (
  id uuid primary key default gen_random_uuid(),
  sport_id uuid not null references planner.sports(id) on delete cascade,
  jurisdiction_code text not null,
  region_id uuid references planner.regions(id) on delete set null,
  phase text not null check (phase in ('pre','mid','finals','post','off')),
  start_month smallint not null check (start_month between 0 and 11),
  end_month smallint not null check (end_month between 1 and 12),
  confidence text not null default 'indicative' check (confidence in ('official','source_verified','indicative','unverified')),
  season_year smallint,
  source_id uuid references planner.sources(id) on delete set null,
  notes text,
  checked_at date,
  created_at timestamptz not null default now(),
  check (end_month > start_month)
);

create index if not exists season_patterns_sport_jurisdiction_idx
  on planner.season_patterns (sport_id, jurisdiction_code, start_month);

create table if not exists planner.councils (
  id uuid primary key default gen_random_uuid(),
  jurisdiction_code text not null default 'NSW',
  name text not null,
  region_id uuid references planner.regions(id) on delete set null,
  official_url text,
  source_id uuid references planner.sources(id) on delete set null,
  pathway_status text not null default 'discovery_only'
    check (pathway_status in ('verified_pathway','discovery_only','no_dedicated_sport_grant_found','needs_review')),
  checked_at date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (jurisdiction_code, name)
);

create table if not exists planner.organisations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organisation_type text not null
    check (organisation_type in ('national_body','state_body','regional_association','local_association','club','programme_provider','council','other')),
  jurisdiction_code text,
  region_id uuid references planner.regions(id) on delete set null,
  council_id uuid references planner.councils(id) on delete set null,
  locality text,
  postcode text,
  website_url text,
  public_contact_name text,
  public_contact_email text,
  public_contact_phone text,
  source_id uuid references planner.sources(id) on delete set null,
  verification_status text not null default 'unverified'
    check (verification_status in ('verified','partially_verified','unverified','needs_review','inactive')),
  checked_at date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists organisations_council_idx on planner.organisations (council_id);
create index if not exists organisations_region_type_idx on planner.organisations (region_id, organisation_type);

create table if not exists planner.organisation_relationships (
  parent_organisation_id uuid not null references planner.organisations(id) on delete cascade,
  child_organisation_id uuid not null references planner.organisations(id) on delete cascade,
  relationship_type text not null
    check (relationship_type in ('listed_under','governs','coordinates','affiliates','administers','supports')),
  source_id uuid references planner.sources(id) on delete set null,
  checked_at date,
  notes text,
  created_at timestamptz not null default now(),
  primary key (parent_organisation_id, child_organisation_id, relationship_type),
  check (parent_organisation_id <> child_organisation_id)
);

create index if not exists organisation_relationships_child_idx
  on planner.organisation_relationships (child_organisation_id);
create index if not exists organisation_relationships_parent_idx
  on planner.organisation_relationships (parent_organisation_id);

create table if not exists planner.sport_organisations (
  sport_id uuid not null references planner.sports(id) on delete cascade,
  organisation_id uuid not null references planner.organisations(id) on delete cascade,
  relationship_type text not null default 'delivers'
    check (relationship_type in ('governs','coordinates','affiliates','delivers','supports','funds')),
  primary key (sport_id, organisation_id, relationship_type)
);

create table if not exists planner.programmes (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references planner.organisations(id) on delete cascade,
  sport_id uuid references planner.sports(id) on delete set null,
  name text not null,
  programme_type text not null default 'participation',
  participant_groups text[] not null default '{}',
  inclusion_focus text[] not null default '{}',
  age_range text,
  venue text,
  locality text,
  schedule_text text,
  cost_text text,
  accepting_enquiries boolean,
  source_id uuid references planner.sources(id) on delete set null,
  verification_status text not null default 'unverified'
    check (verification_status in ('verified','partially_verified','unverified','needs_review','inactive')),
  checked_at date,
  next_review_at date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists programmes_sport_status_idx on planner.programmes (sport_id, verification_status);

create table if not exists planner.opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  opportunity_type text not null
    check (opportunity_type in ('grant','sponsorship','event','facility','ground_booking','training','other')),
  provider_organisation_id uuid references planner.organisations(id) on delete set null,
  council_id uuid references planner.councils(id) on delete set null,
  region_id uuid references planner.regions(id) on delete set null,
  jurisdiction_code text,
  amount_min numeric(12,2),
  amount_max numeric(12,2),
  opens_on date,
  closes_on date,
  status text not null default 'needs_review'
    check (status in ('open','upcoming','closed','ongoing','paused','needs_review')),
  official_url text,
  eligibility_summary text,
  source_id uuid references planner.sources(id) on delete set null,
  checked_at date,
  next_review_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (amount_min is null or amount_min >= 0),
  check (amount_max is null or amount_max >= 0),
  check (amount_min is null or amount_max is null or amount_max >= amount_min)
);

create index if not exists opportunities_region_status_dates_idx
  on planner.opportunities (region_id, status, closes_on);
create index if not exists opportunities_council_idx on planner.opportunities (council_id);

-- Coordinator responsibilities are deliberately separate from the shared intelligence.
create table if not exists planner.coordinator_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists planner.coordinator_portfolios (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  active boolean not null default true
);

create table if not exists planner.coordinator_assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references planner.coordinator_profiles(user_id) on delete cascade,
  portfolio_id uuid references planner.coordinator_portfolios(id) on delete set null,
  sport_id uuid references planner.sports(id) on delete set null,
  region_id uuid references planner.regions(id) on delete set null,
  council_id uuid references planner.councils(id) on delete set null,
  assignment_reason text not null,
  starts_on date,
  ends_on date,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  check (ends_on is null or starts_on is null or ends_on >= starts_on)
);

create index if not exists coordinator_assignments_user_active_idx
  on planner.coordinator_assignments (user_id, active);

create table if not exists planner.engagement_records (
  id uuid primary key default gen_random_uuid(),
  coordinator_user_id uuid not null references planner.coordinator_profiles(user_id) on delete restrict,
  organisation_id uuid references planner.organisations(id) on delete set null,
  sport_id uuid references planner.sports(id) on delete set null,
  council_id uuid references planner.councils(id) on delete set null,
  engagement_reason text not null,
  engagement_type text,
  status text not null default 'planned'
    check (status in ('planned','in_progress','waiting','completed','deferred','closed')),
  planned_for date,
  completed_at timestamptz,
  next_action text,
  next_action_due date,
  outcome_summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists engagement_records_coordinator_date_idx
  on planner.engagement_records (coordinator_user_id, planned_for desc);
create index if not exists engagement_records_organisation_idx
  on planner.engagement_records (organisation_id);

-- Preserve provenance for every imported/changed source record.
create table if not exists planner.data_change_log (
  id bigint generated always as identity primary key,
  entity_table text not null,
  entity_id uuid not null,
  change_type text not null check (change_type in ('insert','update','deactivate','review')),
  source_id uuid references planner.sources(id) on delete set null,
  changed_by uuid references auth.users(id) on delete set null,
  changed_at timestamptz not null default now(),
  change_summary text
);

-- Private schema: no direct client grants or exposed API policies are created here.
-- Access should be provided through a reviewed server-side API after auth/RLS design.


-- Future interoperability only: stable mapping references to external systems.
-- This table does not connect databases or trigger synchronisation. It records
-- identifiers only if/when a deliberate export/import agreement is introduced.
create table if not exists planner.external_references (
  id uuid primary key default gen_random_uuid(),
  entity_table text not null,
  entity_id uuid not null,
  external_system text not null,
  external_id text not null,
  external_url text,
  last_matched_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  unique (entity_table, entity_id, external_system),
  unique (external_system, external_id)
);

create index if not exists external_references_entity_idx
  on planner.external_references (entity_table, entity_id);


-- Versioned import batches make each future ingestion run auditable and repeatable.
create table if not exists planner.import_batches (
  id uuid primary key default gen_random_uuid(),
  source_snapshot_date date,
  schema_version text not null,
  source_commit text,
  status text not null default 'prepared'
    check (status in ('prepared','validated','importing','completed','failed')),
  record_counts jsonb not null default '{}'::jsonb,
  error_summary text,
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists planner.competition_calendar (
  id uuid primary key default gen_random_uuid(),
  sport_id uuid not null references planner.sports(id) on delete cascade,
  name text not null,
  region_id uuid references planner.regions(id) on delete set null,
  locality text,
  starts_on date,
  ends_on date,
  date_label text,
  status text not null default 'needs_review'
    check (status in ('upcoming','in_season','completed','ongoing','needs_review')),
  official_url text,
  source_id uuid references planner.sources(id) on delete set null,
  notes text,
  checked_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_on is null or starts_on is null or ends_on >= starts_on)
);

create index if not exists competition_calendar_sport_dates_idx
  on planner.competition_calendar (sport_id, starts_on, ends_on);


create table if not exists planner.sport_sources (
  sport_id uuid not null references planner.sports(id) on delete cascade,
  source_id uuid not null references planner.sources(id) on delete cascade,
  relationship_type text not null
    check (relationship_type in ('official_directory','club_finder','competition_calendar','recognition_directory','guidance')),
  notes text,
  primary key (sport_id, source_id, relationship_type)
);

create index if not exists sport_sources_source_idx
  on planner.sport_sources (source_id);
