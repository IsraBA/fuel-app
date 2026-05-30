import type { FuelEntry } from '@/shared/types';

/**
 * TEMPORARY preview data so the dashboard renders before auth/DB are wired.
 * Remove once the Home screen reads real fill-ups from Supabase.
 */
const base = {
  vehicleId: '00000000-0000-0000-0000-000000000002',
  userId: '00000000-0000-0000-0000-000000000003',
  odometerPhotoUrl: null,
  pumpPhotoUrl: null,
  note: null,
};

export const MOCK_ENTRIES: FuelEntry[] = [
  { id: 'm1', distanceKm: 507, liters: 41.8, price: 290, filledAt: '2026-05-28T09:00:00.000Z', createdAt: '2026-05-28T09:00:00.000Z', ...base },
  { id: 'm2', distanceKm: 488, liters: 40.2, price: 281, filledAt: '2026-05-14T09:00:00.000Z', createdAt: '2026-05-14T09:00:00.000Z', ...base },
  { id: 'm3', distanceKm: 521, liters: 43.0, price: 305, filledAt: '2026-04-30T09:00:00.000Z', createdAt: '2026-04-30T09:00:00.000Z', ...base },
  { id: 'm4', distanceKm: 470, liters: 39.5, price: 276, filledAt: '2026-04-16T09:00:00.000Z', createdAt: '2026-04-16T09:00:00.000Z', ...base },
  { id: 'm5', distanceKm: 499, liters: 41.0, price: 288, filledAt: '2026-04-02T09:00:00.000Z', createdAt: '2026-04-02T09:00:00.000Z', ...base },
];
