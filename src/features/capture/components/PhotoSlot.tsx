import { View, Image, Alert } from 'react-native';
import { Card, Txt, Button } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { spacing, radius } from '@/shared/theme';
import { takePhoto, pickPhoto } from '../services/photos';
import type { CapturedPhoto } from '../types';

interface Props {
  label: string;
  photo: CapturedPhoto | null;
  onChange: (photo: CapturedPhoto) => void;
}

/** One photo slot: a preview (if chosen) plus Camera / Gallery actions. */
export function PhotoSlot({ label, photo, onChange }: Props) {
  const { t } = useI18n();
  const run = async (fn: () => Promise<CapturedPhoto | null>) => {
    try {
      const result = await fn();
      if (result) onChange(result);
    } catch {
      Alert.alert(t('capture.permissionNeeded'));
    }
  };
  return (
    <Card style={{ gap: spacing.sm, alignItems: 'flex-start' }}>
      <Txt variant="label" bold>
        {label}
      </Txt>
      {photo ? (
        <Image
          source={{ uri: photo.uri }}
          style={{ width: '100%', height: 150, borderRadius: radius.md }}
        />
      ) : null}
      <View style={{ flexDirection: 'row', gap: spacing.sm, alignSelf: 'stretch' }}>
        <View style={{ flex: 1 }}>
          <Button label={t('capture.takePhoto')} icon="camera" variant="secondary" onPress={() => run(takePhoto)} />
        </View>
        <View style={{ flex: 1 }}>
          <Button label={t('capture.pickPhoto')} icon="images" variant="secondary" onPress={() => run(pickPhoto)} />
        </View>
      </View>
    </Card>
  );
}
