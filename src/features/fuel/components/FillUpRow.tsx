import { View } from 'react-native';
import type { FuelEntry } from '@/shared/types';
import { Card, Txt, IconChip, Money } from '@/shared/ui';
import { computeFillUpMetrics } from '@/features/stats/calculations';
import { useI18n } from '@/shared/i18n';
import { formatDate, formatDecimal } from '@/shared/utils/format';
import { useTheme, spacing } from '@/shared/theme';

/** A single fill-up row: efficiency + date/liters on one side, price on the other. */
export function FillUpRow({ entry, index = 0 }: { entry: FuelEntry; index?: number }) {
  const { t } = useI18n();
  const { pastels } = useTheme();
  const { kmPerLiter } = computeFillUpMetrics(entry);
  return (
    <Card style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
      <IconChip name="water" tint={pastels[index % pastels.length]} />
      <View style={{ flex: 1, alignItems: 'flex-start' }}>
        <Txt variant="label" bold>
          {formatDecimal(kmPerLiter)} {t('units.kmPerLiter')}
        </Txt>
        <Txt variant="caption" tone="muted">
          {formatDate(entry.filledAt)} · {formatDecimal(entry.liters)} {t('units.liter')}
        </Txt>
      </View>
      <Money amount={entry.price} size={20} />
    </Card>
  );
}
