import { router } from 'expo-router';
import { Screen, Button, EmptyState } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { summarize } from '@/features/stats/calculations';
import { MOCK_ENTRIES } from './mockData';
import { HomeHero } from './components/HomeHero';
import { StatsRow } from './components/StatsRow';
import { RecentFillUps } from './components/RecentFillUps';

const goToCapture = () => router.push('/capture');

/** Dashboard. Currently reads MOCK_ENTRIES; swaps to real data once DB is wired. */
export function HomeScreen() {
  const { t } = useI18n();
  const entries = MOCK_ENTRIES;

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
      <RecentFillUps entries={entries} />
    </Screen>
  );
}
