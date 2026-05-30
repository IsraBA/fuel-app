import { View } from 'react-native';
import { Card, Txt, Money, IconChip } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme, spacing } from '@/shared/theme';

const WHITE = '#FFFFFF';
const WHITE_DIM = 'rgba(255,255,255,0.7)';
const DARK_ICON = '#16191D'; // chip is always white, so icon stays dark in both themes

/** Bold, filled accent hero: total spent in white on green, with a logo chip. */
export function HomeHero({ totalSpent }: { totalSpent: number }) {
  const { t } = useI18n();
  const { colors } = useTheme();
  return (
    <Card style={{ gap: spacing.sm, backgroundColor: colors.primary }}>
      <View
        style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Txt variant="label" style={{ color: WHITE_DIM }}>
          {t('home.totalSpent')}
        </Txt>
        {/* TODO: replace placeholder logo with real brand icon */}
        <IconChip name="car-sport" tint={WHITE} fg={DARK_ICON} />
      </View>
      <Money amount={totalSpent} size={44} color={WHITE} centsColor={WHITE_DIM} />
    </Card>
  );
}
