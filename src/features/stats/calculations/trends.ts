import type { FuelEntry } from '@/shared/types';
import { computeFillUpMetrics } from './fillUpMetrics';

/** One point on a trend chart, chronologically ordered. */
export interface TrendPoint {
  filledAt: string;
  kmPerLiter: number;
  pricePerLiter: number;
}

/** Pure: builds a chronologically sorted trend series from fill-ups. */
export function buildTrend(entries: FuelEntry[]): TrendPoint[] {
  return [...entries]
    .sort((a, b) => a.filledAt.localeCompare(b.filledAt))
    .map((e) => {
      const { kmPerLiter, pricePerLiter } = computeFillUpMetrics(e);
      return { filledAt: e.filledAt, kmPerLiter, pricePerLiter };
    });
}

/** Pure: trailing simple moving average; first points use the partial window. */
export function movingAverage(values: number[], window: number): number[] {
  return values.map((_, i) => {
    const start = Math.max(0, i - window + 1);
    const slice = values.slice(start, i + 1);
    return slice.reduce((a, b) => a + b, 0) / slice.length;
  });
}
