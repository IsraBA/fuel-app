import { Card, Txt, Money } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme } from '@/shared/theme';
import type { FuelSummary } from '@/features/stats/calculations';

/** A highlighted banner showing the average cost per kilometer. */
export function CostPerKmBanner({ summary }: { summary: FuelSummary }) {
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
        {t('home.costPerKm')}
      </Txt>
      <Money amount={summary.avgCostPerKm} size={24} />
    </Card>
  );
}
