import { View, Pressable, Alert } from 'react-native';
import { Txt, Button } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme, spacing } from '@/shared/theme';
import { pickTwoPhotos, takeTwoPhotos } from '../services/photos';
import type { CapturedPhoto } from '../types';

interface Props {
  onPhotos: (photos: CapturedPhoto[]) => void;
  onManual: () => void;
  error?: string | null;
}

/** Step 1: two big actions (upload / take) + a small manual-entry link. */
export function CollectStep({ onPhotos, onManual, error }: Props) {
  const { t } = useI18n();
  const { colors } = useTheme();
  const run = async (fn: () => Promise<CapturedPhoto[]>) => {
    try {
      const photos = await fn();
      if (photos.length === 0) return;
      if (photos.length < 2) Alert.alert(t('capture.needTwo'));
      else onPhotos(photos);
    } catch {
      Alert.alert(t('capture.permissionNeeded'));
    }
  };
  return (
    <View style={{ gap: spacing.md }}>
      <Txt tone="muted">{t('capture.instructions')}</Txt>
      {error ? <Txt style={{ color: colors.negative }}>{error}</Txt> : null}
      <Button label={t('capture.uploadPhotos')} icon="images" onPress={() => run(pickTwoPhotos)} />
      <Button
        label={t('capture.takePhotos')}
        icon="camera"
        variant="secondary"
        onPress={() => run(takeTwoPhotos)}
      />
      <Pressable onPress={onManual} style={{ alignItems: 'center', paddingVertical: spacing.sm }}>
        <Txt tone="primary">{t('capture.manualEntry')}</Txt>
      </Pressable>
    </View>
  );
}
