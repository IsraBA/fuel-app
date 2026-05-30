import { View } from 'react-native';
import { TextField, Button, Txt } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { spacing } from '@/shared/theme';
import { formatDate } from '@/shared/utils/format';
import type { DraftFields } from '../hooks/useConfirmForm';

interface Props {
  fields: DraftFields;
  setField: (key: keyof DraftFields, value: string) => void;
  onSave: () => void;
  saving: boolean;
}

/** Step 2: review/correct the AI-filled values, then confirm to save. */
export function ConfirmStep({ fields, setField, onSave, saving }: Props) {
  const { t } = useI18n();
  const numeric = (key: keyof DraftFields, label: string) => (
    <TextField
      label={label}
      value={fields[key]}
      onChangeText={(v) => setField(key, v)}
      keyboardType="numeric"
    />
  );
  return (
    <View style={{ gap: spacing.md }}>
      {numeric('distanceKm', t('capture.distanceKm'))}
      {numeric('liters', t('capture.liters'))}
      {numeric('price', t('capture.price'))}
      <View style={{ gap: spacing.xs, alignItems: 'flex-start' }}>
        <Txt variant="caption" tone="muted">
          {t('capture.date')}
        </Txt>
        <Txt variant="label">{formatDate(fields.filledAt)}</Txt>
      </View>
      <Button label={t('common.confirm')} onPress={onSave} loading={saving} />
    </View>
  );
}
