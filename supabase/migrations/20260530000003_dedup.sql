-- Prevent saving the same fill-up twice: identical values at the same time
-- (e.g. a double submit) collapse to a single row.
create unique index fuel_entries_dedup
  on public.fuel_entries (user_id, vehicle_id, distance_km, liters, price, filled_at);
