import { View } from 'react-native';
import { StatTile } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme, spacing } from '@/shared/theme';
import { formatDecimal } from '@/shared/utils/format';
import type { FuelSummary } from '@/features/stats/calculations';

/** Two headline metrics in pastel tiles: average efficiency and cost per km. */
export function StatsRow({ summary }: { summary: FuelSummary }) {
  const { t } = useI18n();
  const { pastels } = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: spacing.md }}>
      <StatTile
        label={t('home.avgEfficiency')}
        value={formatDecimal(summary.avgKmPerLiter)}
        unit={t('units.kmPerLiter')}
        tint={pastels[0]}
        icon="leaf-outline"
      />
      <StatTile
        label={t('home.costPerKm')}
        value={formatDecimal(summary.avgCostPerKm, 2)}
        unit={t('units.currency')}
        tint={pastels[4]}
        icon="cash-outline"
      />
    </View>
  );
}
