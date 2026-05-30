-- Prevent saving the same fill-up twice: identical values at the same time
-- (e.g. a double submit) collapse to a single row.

-- First remove any pre-existing duplicates (keep one row per group).
delete from public.fuel_entries a
using public.fuel_entries b
where a.ctid < b.ctid
  and a.user_id = b.user_id
  and a.vehicle_id = b.vehicle_id
  and a.distance_km = b.distance_km
  and a.liters = b.liters
  and a.price = b.price
  and a.filled_at = b.filled_at;

create unique index fuel_entries_dedup
  on public.fuel_entries (user_id, vehicle_id, distance_km, liters, price, filled_at);
