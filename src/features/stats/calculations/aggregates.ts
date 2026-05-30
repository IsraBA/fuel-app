import type { FuelEntry } from '@/shared/types';

/** Aggregate stats across many fill-ups. */
export interface FuelSummary {
  fillUpCount: number;
  totalLiters: number;
  totalSpent: number;
  totalDistanceKm: number;
  avgKmPerLiter: number;
  avgPricePerLiter: number;
  avgCostPerKm: number;
}

const ZERO_SUMMARY: FuelSummary = {
  fillUpCount: 0,
  totalLiters: 0,
  totalSpent: 0,
  totalDistanceKm: 0,
  avgKmPerLiter: 0,
  avgPricePerLiter: 0,
  avgCostPerKm: 0,
};

const sum = (xs: number[]): number => xs.reduce((a, b) => a + b, 0);

/**
 * Pure: aggregates a list of fill-ups.
 * Averages are distance-weighted (total km / total liters), which is the
 * correct way to average efficiency — not the mean of per-fill ratios.
 */
export function summarize(entries: FuelEntry[]): FuelSummary {
  if (entries.length === 0) return ZERO_SUMMARY;
  const totalLiters = sum(entries.map((e) => e.liters));
  const totalSpent = sum(entries.map((e) => e.price));
  const totalDistanceKm = sum(entries.map((e) => e.distanceKm));
  return {
    fillUpCount: entries.length,
    totalLiters,
    totalSpent,
    totalDistanceKm,
    avgKmPerLiter: totalDistanceKm / totalLiters,
    avgPricePerLiter: totalSpent / totalLiters,
    avgCostPerKm: totalSpent / totalDistanceKm,
  };
}
