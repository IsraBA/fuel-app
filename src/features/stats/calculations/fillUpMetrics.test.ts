import { describe, it, expect } from 'vitest';
import { computeFillUpMetrics } from './fillUpMetrics';

describe('computeFillUpMetrics', () => {
  // Matches the sample photos: 507.8 km trip, ~41.86 L.
  it('computes efficiency, consumption, and costs', () => {
    const m = computeFillUpMetrics({ distanceKm: 500, liters: 40, price: 320 });
    expect(m.kmPerLiter).toBeCloseTo(12.5);
    expect(m.litersPer100km).toBeCloseTo(8);
    expect(m.pricePerLiter).toBeCloseTo(8);
    expect(m.costPerKm).toBeCloseTo(0.64);
  });

  it('is consistent: kmPerLiter and litersPer100km are reciprocals (x100)', () => {
    const m = computeFillUpMetrics({ distanceKm: 333, liters: 41.86, price: 290 });
    expect(m.kmPerLiter * m.litersPer100km).toBeCloseTo(100);
  });
});
