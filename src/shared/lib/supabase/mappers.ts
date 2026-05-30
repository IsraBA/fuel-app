import type { FuelEntry, Vehicle } from '@/shared/types';

/** Raw DB row shapes (snake_case). Mapping is centralized here. */
export interface FuelEntryRow {
  id: string;
  user_id: string;
  vehicle_id: string;
  distance_km: number;
  liters: number;
  price: number;
  filled_at: string;
  odometer_photo_url: string | null;
  pump_photo_url: string | null;
  note: string | null;
  created_at: string;
}

export function rowToFuelEntry(r: FuelEntryRow): FuelEntry {
  return {
    id: r.id,
    userId: r.user_id,
    vehicleId: r.vehicle_id,
    distanceKm: r.distance_km,
    liters: r.liters,
    price: r.price,
    filledAt: r.filled_at,
    odometerPhotoUrl: r.odometer_photo_url,
    pumpPhotoUrl: r.pump_photo_url,
    note: r.note,
    createdAt: r.created_at,
  };
}

export interface VehicleRow {
  id: string;
  user_id: string;
  name: string;
  make: string | null;
  model: string | null;
  year: number | null;
  fuel_type: Vehicle['fuelType'];
  manufacturer_km_per_liter: number | null;
  created_at: string;
}

export function rowToVehicle(r: VehicleRow): Vehicle {
  return {
    id: r.id,
    userId: r.user_id,
    name: r.name,
    make: r.make,
    model: r.model,
    year: r.year,
    fuelType: r.fuel_type,
    manufacturerKmPerLiter: r.manufacturer_km_per_liter,
    createdAt: r.created_at,
  };
}
