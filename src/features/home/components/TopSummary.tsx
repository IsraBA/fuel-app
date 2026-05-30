import { View } from 'react-native';
import { Card, Txt, Money, IconChip } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme, spacing } from '@/shared/theme';
import { groupThousands } from '@/shared/utils/format';

const WHITE = '#FFFFFF';
const WHITE_DIM = 'rgba(255,255,255,0.7)';
const DARK_ICON = '#16191D';

interface Props {
  totalSpent: number;
  totalDistanceKm: number;
}

/** Top row: total spent (filled accent) and total distance, split 50/50. */
export function TopSummary({ totalSpent, totalDistanceKm }: Props) {
  const { t } = useI18n();
  const { colors, pastels } = useTheme();
  const headerRow = { flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const };
  return (
    <View style={{ flexDirection: 'row', gap: spacing.md }}>
      <Card style={{ flex: 1, gap: spacing.sm, backgroundColor: colors.primary }}>
        <View style={headerRow}>
          <Txt variant="caption" style={{ color: WHITE_DIM }}>
            {t('home.totalSpent')}
          </Txt>
          <IconChip name="wallet-outline" size={16} tint={WHITE} fg={DARK_ICON} />
        </View>
        <Money amount={totalSpent} size={28} color={WHITE} centsColor={WHITE_DIM} />
      </Card>
      <Card style={{ flex: 1, gap: spacing.sm, backgroundColor: pastels[3] }}>
        <View style={headerRow}>
          <Txt variant="caption" tone="muted">
            {t('stats.totalDistance')}
          </Txt>
          <IconChip name="speedometer" size={16} tint={colors.card} />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4 }}>
          <Txt variant="heading" bold>
            {groupThousands(totalDistanceKm)}
          </Txt>
          <Txt variant="caption" tone="muted" style={{ marginBottom: 4 }}>
            {t('units.km')}
          </Txt>
        </View>
      </Card>
    </View>
  );
}
