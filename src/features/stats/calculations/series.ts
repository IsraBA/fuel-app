import type { FuelEntry } from '@/shared/types';
import { computeFillUpMetrics } from './fillUpMetrics';

export type Metric = 'efficiency' | 'spending' | 'pricePerLiter';

/** One bar: a short date label and the metric value. */
export interface ChartPoint {
  label: string;
  value: number;
}

const MAX_BARS = 8;

function valueFor(entry: FuelEntry, metric: Metric): number {
  const m = computeFillUpMetrics(entry);
  if (metric === 'efficiency') return m.kmPerLiter;
  if (metric === 'pricePerLiter') return m.pricePerLiter;
  return entry.price;
}

function shortLabel(iso: string): string {
  const d = new Date(iso);
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

/** Pure: chronological chart series for a metric (last MAX_BARS fill-ups). */
export function buildChartData(entries: FuelEntry[], metric: Metric): ChartPoint[] {
  return [...entries]
    .sort((a, b) => a.filledAt.localeCompare(b.filledAt))
    .slice(-MAX_BARS)
    .map((entry) => ({ label: shortLabel(entry.filledAt), value: valueFor(entry, metric) }));
}
