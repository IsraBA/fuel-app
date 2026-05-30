import { View } from 'react-native';
import { Card, Txt } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme } from '@/shared/theme';
import { groupThousands } from '@/shared/utils/format';
import type { FuelSummary } from '@/features/stats/calculations';

/** Highlighted banner showing the total distance driven. */
export function TotalDistanceBanner({ summary }: { summary: FuelSummary }) {
  const { t } = useI18n();
  const { colors } = useTheme();
  return (
    <Card
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.primaryTint,
      }}
    >
      <Txt variant="label" bold>
        {t('stats.totalDistance')}
      </Txt>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4 }}>
        <Txt variant="heading" bold>
          {groupThousands(summary.totalDistanceKm)}
        </Txt>
        <Txt variant="caption" tone="muted" style={{ marginBottom: 4 }}>
          {t('units.km')}
        </Txt>
      </View>
    </Card>
  );
}
