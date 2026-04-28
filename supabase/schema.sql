-- GPS Art Routes - Supabase Schema

-- Routes table
create table if not exists routes (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  description  text,
  shape_category text not null default 'other',
  activity_type text not null default 'run' check (activity_type in ('run', 'cycle', 'both')),
  distance_km  numeric(6,2) not null,
  elevation_gain_m numeric(6,1),
  gpx_url      text not null,
  area         text not null default 'Manchester',
  difficulty   text not null default 'moderate' check (difficulty in ('easy', 'moderate', 'hard')),
  tags         text[] default '{}',
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- Trigger to keep updated_at current
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger routes_updated_at
  before update on routes
  for each row execute function set_updated_at();

-- Public read, authenticated write
alter table routes enable row level security;

create policy "Public can read routes"
  on routes for select to anon using (true);

create policy "Authenticated users can insert routes"
  on routes for insert to authenticated with check (true);

create policy "Authenticated users can update routes"
  on routes for update to authenticated using (true);

create policy "Authenticated users can delete routes"
  on routes for delete to authenticated using (true);

-- Storage bucket for GPX files
insert into storage.buckets (id, name, public)
values ('gpx-files', 'gpx-files', true)
on conflict (id) do nothing;

create policy "Public can read GPX files"
  on storage.objects for select to anon
  using (bucket_id = 'gpx-files');

create policy "Authenticated can upload GPX files"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'gpx-files');

create policy "Authenticated can delete GPX files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'gpx-files');
