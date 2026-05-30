import { Screen, EmptyState } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';

// Placeholder until the Stats/charts feature is built in its phase.
export default function StatsRoute() {
  const { t } = useI18n();
  return (
    <Screen>
      <EmptyState icon="stats-chart-outline" title={t('tabs.stats')} body={t('home.emptyBody')} />
    </Screen>
  );
}
