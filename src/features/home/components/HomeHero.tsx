import { View } from 'react-native';
import { Card, Txt, Money, IconChip } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { spacing } from '@/shared/theme';

/** Hero card: total spent, with a (placeholder) app logo chip. */
export function HomeHero({ totalSpent }: { totalSpent: number }) {
  const { t } = useI18n();
  return (
    <Card style={{ gap: spacing.sm }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Txt variant="label" tone="muted">
          {t('home.totalSpent')}
        </Txt>
        {/* TODO: replace placeholder logo with real brand icon */}
        <IconChip name="car-sport" />
      </View>
      <Money amount={totalSpent} size={44} />
    </Card>
  );
}
