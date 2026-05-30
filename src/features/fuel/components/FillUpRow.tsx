import { View, Pressable, Alert } from 'react-native';
import type { FuelEntry } from '@/shared/types';
import { Card, Txt, IconChip, Money } from '@/shared/ui';
import { computeFillUpMetrics } from '@/features/stats/calculations';
import { useI18n } from '@/shared/i18n';
import { formatDate, formatDecimal } from '@/shared/utils/format';
import { useTheme, spacing } from '@/shared/theme';

interface Props {
  entry: FuelEntry;
  index?: number;
  onDelete?: (id: string) => void;
}

/** A fill-up row: efficiency + date/liters and price. Long-press to delete. */
export function FillUpRow({ entry, index = 0, onDelete }: Props) {
  const { t } = useI18n();
  const { pastels } = useTheme();
  const { kmPerLiter } = computeFillUpMetrics(entry);
  const confirmDelete = () => {
    if (!onDelete) return;
    Alert.alert(t('fuel.deleteTitle'), t('fuel.deleteConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.delete'), style: 'destructive', onPress: () => onDelete(entry.id) },
    ]);
  };
  return (
    <Pressable onLongPress={confirmDelete} delayLongPress={350}>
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
        <View style={{ alignItems: 'flex-end', gap: 2 }}>
          <Money amount={entry.price} size={20} />
          <Txt variant="caption" tone="muted">
            {formatDecimal(entry.distanceKm)} {t('units.km')}
          </Txt>
        </View>
      </Card>
    </Pressable>
  );
}
