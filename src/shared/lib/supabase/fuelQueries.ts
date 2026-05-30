import { supabase } from './client';
import { TABLES } from '@/shared/constants';
import { rowToFuelEntry, type FuelEntryRow } from './mappers';
import type { DraftFuelEntry, FuelEntry } from '@/shared/types';

/** Fields needed to create a fill-up (id/userId/createdAt are DB-generated). */
export interface NewFuelEntry extends DraftFuelEntry {
  vehicleId: string;
  odometerPhotoUrl?: string | null;
  pumpPhotoUrl?: string | null;
  note?: string | null;
}

/** Lists a vehicle's fill-ups, newest first. RLS scopes this to the user. */
export async function listFuelEntries(vehicleId: string): Promise<FuelEntry[]> {
  const { data, error } = await supabase
    .from(TABLES.fuelEntries)
    .select('*')
    .eq('vehicle_id', vehicleId)
    .order('filled_at', { ascending: false });
  if (error) throw error;
  return (data as FuelEntryRow[]).map(rowToFuelEntry);
}

/** One page of a vehicle's fill-ups (newest first) for infinite scroll. */
export async function listFuelEntriesPage(
  vehicleId: string,
  offset: number,
  limit: number,
): Promise<FuelEntry[]> {
  const { data, error } = await supabase
    .from(TABLES.fuelEntries)
    .select('*')
    .eq('vehicle_id', vehicleId)
    .order('filled_at', { ascending: false })
    .range(offset, offset + limit - 1);
  if (error) throw error;
  return (data as FuelEntryRow[]).map(rowToFuelEntry);
}

function toInsertRow(entry: NewFuelEntry, userId: string) {
  return {
    user_id: userId,
    vehicle_id: entry.vehicleId,
    distance_km: entry.distanceKm,
    liters: entry.liters,
    price: entry.price,
    filled_at: entry.filledAt,
    odometer_photo_url: entry.odometerPhotoUrl ?? null,
    pump_photo_url: entry.pumpPhotoUrl ?? null,
    note: entry.note ?? null,
  };
}

export async function insertFuelEntry(entry: NewFuelEntry): Promise<FuelEntry | null> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) throw new Error('Not authenticated');
  const { data, error } = await supabase
    .from(TABLES.fuelEntries)
    .insert(toInsertRow(entry, auth.user.id))
    .select('*')
    .single();
  // 23505 = unique violation: an identical fill-up already exists → keep one.
  if (error) {
    if (error.code === '23505') return null;
    throw error;
  }
  return rowToFuelEntry(data as FuelEntryRow);
}

export async function deleteFuelEntry(id: string): Promise<void> {
  const { error } = await supabase.from(TABLES.fuelEntries).delete().eq('id', id);
  if (error) throw error;
}
