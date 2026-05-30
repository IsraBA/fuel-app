import { View } from 'react-native';
import { TextField, Button, Txt } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme, spacing } from '@/shared/theme';
import type { DraftFields } from '../hooks/useConfirmForm';
import type { CapturedPhoto } from '../types';
import { PhotoPreview } from './PhotoPreview';
import { DateField } from './DateField';

interface Props {
  fields: DraftFields;
  setField: (key: keyof DraftFields, value: string) => void;
  onSave: () => void;
  saving: boolean;
  error?: string | null;
  photos: CapturedPhoto[];
}

/** Step 2: review the photos + correct the AI-filled values, then confirm. */
export function ConfirmStep({ fields, setField, onSave, saving, error, photos }: Props) {
  const { t } = useI18n();
  const { colors } = useTheme();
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
      <PhotoPreview photos={photos} />
      {error ? <Txt style={{ color: colors.negative }}>{error}</Txt> : null}
      {numeric('distanceKm', t('capture.distanceKm'))}
      {numeric('liters', t('capture.liters'))}
      {numeric('price', t('capture.price'))}
      <DateField value={fields.filledAt} onChange={(iso) => setField('filledAt', iso)} />
      <Button label={t('common.confirm')} onPress={onSave} loading={saving} />
    </View>
  );
}
