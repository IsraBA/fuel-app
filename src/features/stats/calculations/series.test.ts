import { describe, it, expect } from 'vitest';
import type { FuelEntry } from '@/shared/types';
import { buildChartData, buildSpendingPoints } from './series';

const entry = (filledAt: string, distanceKm: number, price: number): FuelEntry => ({
  id: filledAt,
  vehicleId: 'v',
  userId: 'u',
  distanceKm,
  liters: 40,
  price,
  filledAt,
  odometerPhotoUrl: null,
  pumpPhotoUrl: null,
  note: null,
  createdAt: filledAt,
});

describe('buildChartData', () => {
  it('sorts chronologically and maps the chosen metric', () => {
    const data = buildChartData(
      [entry('2026-05-03T00:00:00.000Z', 600, 360), entry('2026-05-01T00:00:00.000Z', 400, 320)],
      'efficiency',
    );
    expect(data.map((d) => d.value)).toEqual([10, 15]); // 400/40, 600/40
  });

  it('uses raw price for the spending metric', () => {
    const data = buildChartData([entry('2026-05-01T00:00:00.000Z', 400, 320)], 'spending');
    expect(data[0].value).toBe(320);
  });
});

describe('buildSpendingPoints', () => {
  it('carries spend and price-per-liter per fill-up', () => {
    const points = buildSpendingPoints([entry('2026-05-01T00:00:00.000Z', 400, 320)]);
    expect(points[0].value).toBe(320); // spend
    expect(points[0].pricePerLiter).toBeCloseTo(8); // 320 / 40
  });
});
