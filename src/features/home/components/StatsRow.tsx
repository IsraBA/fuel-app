import { View } from 'react-native';
import { StatTile } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { spacing } from '@/shared/theme';
import { formatDecimal } from '@/shared/utils/format';
import type { FuelSummary } from '@/features/stats/calculations';

/** Two headline metrics: average efficiency and cost per km. */
export function StatsRow({ summary }: { summary: FuelSummary }) {
  const { t } = useI18n();
  return (
    <View style={{ flexDirection: 'row', gap: spacing.md }}>
      <StatTile
        label={t('home.avgEfficiency')}
        value={formatDecimal(summary.avgKmPerLiter)}
        unit={t('units.kmPerLiter')}
      />
      <StatTile
        label={t('home.costPerKm')}
        value={formatDecimal(summary.avgCostPerKm, 2)}
        unit={t('units.currency')}
      />
    </View>
  );
}
