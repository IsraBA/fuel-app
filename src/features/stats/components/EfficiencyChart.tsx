import { LineChart } from 'react-native-chart-kit';
import { Card, Txt } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { radius, spacing } from '@/shared/theme';
import { buildChartData } from '@/features/stats/calculations';
import type { FuelEntry } from '@/shared/types';
import { useChartConfig } from './useChartConfig';

/** Line chart of efficiency (km/L) over the recent fill-ups. */
export function EfficiencyChart({ entries }: { entries: FuelEntry[] }) {
  const { t } = useI18n();
  const { config, chartWidth } = useChartConfig();
  const points = buildChartData(entries, 'efficiency');
  return (
    <Card style={{ gap: spacing.sm, alignItems: 'flex-start' }}>
      <Txt variant="label" bold>
        {t('stats.efficiency')}
      </Txt>
      <LineChart
        data={{ labels: points.map((p) => p.label), datasets: [{ data: points.map((p) => p.value) }] }}
        width={chartWidth}
        height={180}
        chartConfig={config}
        bezier
        withInnerLines={false}
        withOuterLines={false}
        style={{ borderRadius: radius.md, marginStart: -spacing.sm }}
      />
    </Card>
  );
}
