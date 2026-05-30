import { describe, it, expect } from 'vitest';
import type { FuelEntry } from '@/shared/types';
import { summarize } from './aggregates';

const makeEntry = (over: Partial<FuelEntry>): FuelEntry => ({
  id: '00000000-0000-0000-0000-000000000001',
  vehicleId: '00000000-0000-0000-0000-000000000002',
  userId: '00000000-0000-0000-0000-000000000003',
  distanceKm: 500,
  liters: 40,
  price: 320,
  filledAt: '2026-05-01T10:00:00.000Z',
  odometerPhotoUrl: null,
  pumpPhotoUrl: null,
  note: null,
  createdAt: '2026-05-01T10:00:00.000Z',
  ...over,
});

describe('summarize', () => {
  it('returns a zero summary for no entries', () => {
    expect(summarize([])).toMatchObject({ fillUpCount: 0, totalSpent: 0 });
  });

  it('sums totals and distance-weights the averages', () => {
    const entries = [
      makeEntry({ distanceKm: 400, liters: 40, price: 320 }),
      makeEntry({ distanceKm: 600, liters: 40, price: 360 }),
    ];
    const s = summarize(entries);
    expect(s.fillUpCount).toBe(2);
    expect(s.totalDistanceKm).toBe(1000);
    expect(s.totalLiters).toBe(80);
    expect(s.totalSpent).toBe(680);
    expect(s.avgKmPerLiter).toBeCloseTo(12.5); // 1000 / 80
  });
});
