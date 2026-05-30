import { Txt, Button } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { PhotoSlot } from './PhotoSlot';
import type { CapturedPhoto, PhotoSlotKey } from '../types';

interface Props {
  odometer: CapturedPhoto | null;
  pump: CapturedPhoto | null;
  ready: boolean;
  onSet: (slot: PhotoSlotKey, photo: CapturedPhoto) => void;
  onAnalyze: () => void;
}

/** Step 1: collect the two photos, then analyze. */
export function PhotoStep({ odometer, pump, ready, onSet, onAnalyze }: Props) {
  const { t } = useI18n();
  return (
    <>
      <Txt tone="muted">{t('capture.instructions')}</Txt>
      <PhotoSlot
        label={t('capture.odometerPhoto')}
        photo={odometer}
        onChange={(p) => onSet('odometer', p)}
      />
      <PhotoSlot
        label={t('capture.pumpPhoto')}
        photo={pump}
        onChange={(p) => onSet('pump', p)}
      />
      <Button label={t('capture.analyze')} icon="sparkles" onPress={onAnalyze} disabled={!ready} />
    </>
  );
}
