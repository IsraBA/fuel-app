import { View } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { Card, Txt, Money } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { radius, spacing } from '@/shared/theme';
import { buildChartData, summarize } from '@/features/stats/calculations';
import { formatDecimal } from '@/shared/utils/format';
import type { FuelEntry } from '@/shared/types';
import { useChartConfig } from './useChartConfig';

/** Bar chart of spending per fill-up, with total + average price/liter. */
export function SpendingChart({ entries }: { entries: FuelEntry[] }) {
  const { t } = useI18n();
  const { config, chartWidth } = useChartConfig();
  const points = buildChartData(entries, 'spending');
  const summary = summarize(entries);
  return (
    <Card style={{ gap: spacing.sm, alignItems: 'flex-start' }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          alignSelf: 'stretch',
        }}
      >
        <Txt variant="label" bold>
          {t('stats.spending')}
        </Txt>
        <View style={{ alignItems: 'flex-end' }}>
          <Money amount={summary.totalSpent} size={18} />
          <Txt variant="caption" tone="muted">
            {formatDecimal(summary.avgPricePerLiter, 2)} {t('units.currency')}/{t('units.liter')}
          </Txt>
        </View>
      </View>
      <BarChart
        data={{ labels: points.map((p) => p.label), datasets: [{ data: points.map((p) => p.value) }] }}
        width={chartWidth}
        height={180}
        chartConfig={config}
        yAxisLabel=""
        yAxisSuffix=""
        fromZero
        withInnerLines={false}
        style={{ borderRadius: radius.md, marginStart: -spacing.sm }}
      />
    </Card>
  );
}
