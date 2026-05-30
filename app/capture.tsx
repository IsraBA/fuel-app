import { Screen, EmptyState } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';

// Placeholder until the Capture/confirm flow is built in its phase.
export default function CaptureRoute() {
  const { t } = useI18n();
  return (
    <Screen>
      <EmptyState icon="camera-outline" title={t('capture.title')} body={t('home.emptyBody')} />
    </Screen>
  );
}
