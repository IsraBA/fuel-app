import { View } from 'react-native';
import type { FuelEntry } from '@/shared/types';
import { Card, Txt, IconChip, Money } from '@/shared/ui';
import { computeFillUpMetrics } from '@/features/stats/calculations';
import { useI18n } from '@/shared/i18n';
import { formatDate, formatDecimal } from '@/shared/utils/format';
import { spacing } from '@/shared/theme';

/** A single fill-up row: date + efficiency on one side, price on the other. */
export function FillUpRow({ entry }: { entry: FuelEntry }) {
  const { t } = useI18n();
  const { kmPerLiter } = computeFillUpMetrics(entry);
  return (
    <Card style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
      <IconChip name="water-outline" />
      <View style={{ flex: 1 }}>
        <Txt variant="label" bold>
          {formatDecimal(kmPerLiter)} {t('units.kmPerLiter')}
        </Txt>
        <Txt variant="caption" tone="muted">
          {formatDate(entry.filledAt)} · {formatDecimal(entry.liters)} L
        </Txt>
      </View>
      <Money amount={entry.price} size={20} />
    </Card>
  );
}
