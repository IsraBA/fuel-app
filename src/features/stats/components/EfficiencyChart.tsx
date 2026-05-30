import { useState } from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Card, Txt } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { radius, spacing } from '@/shared/theme';
import { formatDecimal } from '@/shared/utils/format';
import { buildChartData } from '@/features/stats/calculations';
import type { FuelEntry } from '@/shared/types';
import { useChartConfig } from './useChartConfig';

/** Line chart of efficiency (km/L); tap a point to see its value + date. */
export function EfficiencyChart({ entries }: { entries: FuelEntry[] }) {
  const { t } = useI18n();
  const { config, chartWidth } = useChartConfig();
  const points = buildChartData(entries, 'efficiency');
  const [selected, setSelected] = useState<number | null>(null);
  const sel = selected === null ? null : points[selected];
  return (
    <Card style={{ gap: spacing.sm, alignItems: 'flex-start' }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          alignSelf: 'stretch',
        }}
      >
        <Txt variant="label" bold>
          {t('stats.efficiency')}
        </Txt>
        {sel ? (
          <Txt variant="caption" tone="primary" bold>
            {formatDecimal(sel.value)} {t('units.kmPerLiter')} · {sel.label}
          </Txt>
        ) : null}
      </View>
      <LineChart
        data={{ labels: points.map((p) => p.label), datasets: [{ data: points.map((p) => p.value) }] }}
        width={chartWidth}
        height={180}
        chartConfig={config}
        bezier
        withInnerLines={false}
        withOuterLines={false}
        onDataPointClick={({ index }) => setSelected(index)}
        style={{ borderRadius: radius.md, marginStart: -spacing.sm }}
      />
    </Card>
  );
}
