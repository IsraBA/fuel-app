import { router } from 'expo-router';
import { Screen, Button, EmptyState, Loader } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useFuelEntries } from '@/features/fuel';
import { summarize } from '@/features/stats/calculations';
import { HomeHero } from './components/HomeHero';
import { StatsRow } from './components/StatsRow';
import { RecentFillUps } from './components/RecentFillUps';

const goToCapture = () => router.push('/capture');

/** Dashboard: headline metrics + recent fill-ups, from live data. */
export function HomeScreen() {
  const { t } = useI18n();
  const { entries, loading, error, reload, remove } = useFuelEntries();

  if (loading) {
    return (
      <Screen>
        <Loader />
      </Screen>
    );
  }
  if (error) {
    return (
      <Screen>
        <EmptyState
          icon="alert-circle-outline"
          title={t('common.error')}
          actionLabel={t('common.retry')}
          onAction={reload}
        />
      </Screen>
    );
  }
  if (entries.length === 0) {
    return (
      <Screen>
        <EmptyState
          icon="car-outline"
          title={t('home.emptyTitle')}
          body={t('home.emptyBody')}
          actionLabel={t('home.addFillUp')}
          onAction={goToCapture}
        />
      </Screen>
    );
  }

  const summary = summarize(entries);
  return (
    <Screen>
      <HomeHero totalSpent={summary.totalSpent} />
      <StatsRow summary={summary} />
      <Button label={t('home.addFillUp')} onPress={goToCapture} variant="secondary" icon="add" />
      <RecentFillUps entries={entries} onDelete={remove} />
    </Screen>
  );
}
