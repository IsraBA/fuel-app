import type { FillUpMetrics } from '@/shared/types';

/** The inputs needed to compute a single fill-up's metrics. */
export type FillUpInput = {
  distanceKm: number;
  liters: number;
  price: number;
};

/**
 * Pure: derives the metrics for one fill-up.
 * Assumes trip-meter reset + full tank, so each fill-up is self-contained.
 * Values are raw (not rounded); formatting happens in the display layer.
 */
export function computeFillUpMetrics({
  distanceKm,
  liters,
  price,
}: FillUpInput): FillUpMetrics {
  return {
    kmPerLiter: distanceKm / liters,
    litersPer100km: (liters / distanceKm) * 100,
    pricePerLiter: price / liters,
    costPerKm: price / distanceKm,
  };
}
