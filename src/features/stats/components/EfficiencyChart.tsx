import { useState } from 'react';
import { BarChart } from 'react-native-chart-kit';
import { Card } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { radius, spacing } from '@/shared/theme';
import { formatDecimal } from '@/shared/utils/format';
import { buildChartData } from '@/features/stats/calculations';
import type { FuelEntry } from '@/shared/types';
import { useChartConfig } from './useChartConfig';
import { ChartHeader } from './ChartHeader';
import { TappableChart } from './TappableChart';

/** Bar chart of efficiency (km/L); tap a bar to see its value + date. */
export function EfficiencyChart({ entries }: { entries: FuelEntry[] }) {
  const { t } = useI18n();
  const { config, chartWidth } = useChartConfig();
  const points = buildChartData(entries, 'efficiency');
  const [selected, setSelected] = useState<number | null>(null);
  const sel = selected === null ? null : points[selected];
  return (
    <Card style={{ gap: spacing.sm, alignItems: 'flex-start' }}>
      <ChartHeader
        title={t('stats.efficiency')}
        detail={sel ? `${formatDecimal(sel.value)} ${t('units.kmPerLiter')} · ${sel.label}` : null}
      />
      <TappableChart count={points.length} width={chartWidth} onSelect={setSelected}>
        <BarChart
          data={{ labels: points.map((p) => p.label), datasets: [{ data: points.map((p) => p.value) }] }}
          width={chartWidth}
          height={180}
          chartConfig={config}
          yAxisLabel=""
          yAxisSuffix=""
          fromZero
          withInnerLines={false}
          style={{ borderRadius: radius.md }}
        />
      </TappableChart>
    </Card>
  );
}
