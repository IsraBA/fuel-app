import { describe, it, expect } from 'vitest';
import type { FuelEntry } from '@/shared/types';
import { buildTrend, movingAverage } from './trends';

const entry = (filledAt: string, distanceKm: number): FuelEntry => ({
  id: '00000000-0000-0000-0000-000000000001',
  vehicleId: '00000000-0000-0000-0000-000000000002',
  userId: '00000000-0000-0000-0000-000000000003',
  distanceKm,
  liters: 40,
  price: 320,
  filledAt,
  odometerPhotoUrl: null,
  pumpPhotoUrl: null,
  note: null,
  createdAt: filledAt,
});

describe('buildTrend', () => {
  it('sorts chronologically regardless of input order', () => {
    const points = buildTrend([
      entry('2026-05-03T10:00:00.000Z', 600),
      entry('2026-05-01T10:00:00.000Z', 400),
    ]);
    expect(points.map((p) => p.filledAt)).toEqual([
      '2026-05-01T10:00:00.000Z',
      '2026-05-03T10:00:00.000Z',
    ]);
    expect(points[0].kmPerLiter).toBeCloseTo(10); // 400 / 40
  });
});

describe('movingAverage', () => {
  it('smooths with a trailing window', () => {
    expect(movingAverage([10, 20, 30], 2)).toEqual([10, 15, 25]);
  });
});
