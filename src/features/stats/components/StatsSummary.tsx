import { View } from 'react-native';
import { StatTile } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { spacing } from '@/shared/theme';
import { formatDecimal, groupThousands } from '@/shared/utils/format';
import type { FuelSummary } from '@/features/stats/calculations';

/** A 2×2 grid of headline totals/averages. */
export function StatsSummary({ summary }: { summary: FuelSummary }) {
  const { t } = useI18n();
  return (
    <View style={{ gap: spacing.md }}>
      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <StatTile
          label={t('home.totalSpent')}
          value={groupThousands(summary.totalSpent)}
          unit={t('units.currency')}
        />
        <StatTile
          label={t('home.avgEfficiency')}
          value={formatDecimal(summary.avgKmPerLiter)}
          unit={t('units.kmPerLiter')}
        />
      </View>
      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <StatTile
          label={t('stats.totalDistance')}
          value={groupThousands(summary.totalDistanceKm)}
          unit={t('units.km')}
        />
        <StatTile
          label={t('home.costPerKm')}
          value={formatDecimal(summary.avgCostPerKm, 2)}
          unit={t('units.currency')}
        />
      </View>
    </View>
  );
}
