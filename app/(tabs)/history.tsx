import { Screen, EmptyState } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';

// Placeholder until the History feature is built in its phase.
export default function HistoryRoute() {
  const { t } = useI18n();
  return (
    <Screen>
      <EmptyState icon="time-outline" title={t('tabs.history')} body={t('home.emptyBody')} />
    </Screen>
  );
}
