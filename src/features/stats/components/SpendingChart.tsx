import { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { Card } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { radius, spacing } from '@/shared/theme';
import { formatDecimal } from '@/shared/utils/format';
import { buildSpendingPoints, summarize } from '@/features/stats/calculations';
import type { FuelEntry } from '@/shared/types';
import { useChartConfig } from './useChartConfig';
import { ChartHeader } from './ChartHeader';

/** Line chart of spending per fill-up; header shows avg price/liter (or the
 * tapped fill-up's amount + its price/liter). Total spend lives in the hero. */
export function SpendingChart({ entries }: { entries: FuelEntry[] }) {
  const { t } = useI18n();
  const { config, chartWidth } = useChartConfig();
  const points = buildSpendingPoints(entries);
  const summary = summarize(entries);
  const [selected, setSelected] = useState<number | null>(null);
  const perLiter = (value: number) =>
    `${formatDecimal(value, 2)} ${t('units.currency')}/${t('units.liter')}`;
  const sel = selected === null ? null : points[selected];
  const detail = sel
    ? `${formatDecimal(sel.value)} ${t('units.currency')} · ${perLiter(sel.pricePerLiter)} · ${sel.label}`
    : perLiter(summary.avgPricePerLiter);
  return (
    <Card style={{ gap: spacing.sm, alignItems: 'flex-start' }}>
      <ChartHeader title={t('stats.spending')} detail={detail} />
      <LineChart
        data={{ labels: points.map((p) => p.label), datasets: [{ data: points.map((p) => p.value) }] }}
        width={chartWidth}
        height={180}
        chartConfig={config}
        bezier
        fromZero
        withInnerLines={false}
        withOuterLines={false}
        onDataPointClick={({ index }) => setSelected(index)}
        style={{ borderRadius: radius.md, marginStart: -spacing.sm }}
      />
    </Card>
  );
}
