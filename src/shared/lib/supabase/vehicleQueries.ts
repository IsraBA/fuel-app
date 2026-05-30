import { supabase } from './client';
import { TABLES } from '@/shared/constants';
import { rowToVehicle, type VehicleRow } from './mappers';
import type { Vehicle } from '@/shared/types';

/** Fields needed to create a vehicle. */
export interface NewVehicle {
  name: string;
  make?: string | null;
  model?: string | null;
  year?: number | null;
  fuelType?: Vehicle['fuelType'];
  manufacturerKmPerLiter?: number | null;
}

/** Lists the user's vehicles, oldest first. RLS scopes this to the user. */
export async function listVehicles(): Promise<Vehicle[]> {
  const { data, error } = await supabase
    .from(TABLES.vehicles)
    .select('*')
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data as VehicleRow[]).map(rowToVehicle);
}

function toInsertRow(v: NewVehicle, userId: string) {
  return {
    user_id: userId,
    name: v.name,
    make: v.make ?? null,
    model: v.model ?? null,
    year: v.year ?? null,
    fuel_type: v.fuelType ?? null,
    manufacturer_km_per_liter: v.manufacturerKmPerLiter ?? null,
  };
}

export async function insertVehicle(vehicle: NewVehicle): Promise<Vehicle> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) throw new Error('Not authenticated');
  const { data, error } = await supabase
    .from(TABLES.vehicles)
    .insert(toInsertRow(vehicle, auth.user.id))
    .select('*')
    .single();
  if (error) throw error;
  return rowToVehicle(data as VehicleRow);
}
