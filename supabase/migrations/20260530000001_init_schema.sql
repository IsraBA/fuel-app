-- Core schema: vehicles + fuel_entries, with Row Level Security on every table.
-- DB is snake_case; the app maps to camelCase in the Supabase data layer.

create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  make text,
  model text,
  year int,
  fuel_type text check (fuel_type in ('gasoline', 'diesel', 'electric', 'hybrid', 'other')),
  manufacturer_km_per_liter numeric check (manufacturer_km_per_liter > 0),
  created_at timestamptz not null default now()
);

create table public.fuel_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  vehicle_id uuid not null references public.vehicles (id) on delete cascade,
  distance_km numeric not null check (distance_km > 0),
  liters numeric not null check (liters > 0),
  price numeric not null check (price > 0),
  filled_at timestamptz not null,
  odometer_photo_url text,
  pump_photo_url text,
  note text,
  created_at timestamptz not null default now()
);

create index fuel_entries_user_filled_idx on public.fuel_entries (user_id, filled_at desc);
create index fuel_entries_vehicle_filled_idx on public.fuel_entries (vehicle_id, filled_at desc);

-- Row Level Security: a user can only ever touch their own rows.
alter table public.vehicles enable row level security;
alter table public.fuel_entries enable row level security;

create policy "own vehicles" on public.vehicles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own fuel entries" on public.fuel_entries
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
