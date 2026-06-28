create table if not exists public.crm_records (
  id text primary key,
  collection text not null,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create index if not exists crm_records_collection_updated_idx
  on public.crm_records (collection, updated_at desc);

alter table public.crm_records enable row level security;

-- The CRM backend should use SUPABASE_SERVICE_ROLE_KEY on the server.
-- Do not put the service role key in frontend code.
