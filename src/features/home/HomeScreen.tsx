import { useState } from 'react';
import { router } from 'expo-router';
import { Screen, Button, EmptyState, Loader } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useFuelEntries } from '@/features/fuel';
import { summarize } from '@/features/stats/calculations';
import { EfficiencyChart, SpendingChart, StatBanner } from '@/features/stats';
import { MIN_FILLUPS_FOR_TRENDS } from '@/shared/constants';
import { formatDecimal, groupThousands } from '@/shared/utils/format';
import { HomeHero } from './components/HomeHero';
import { StatsRow } from './components/StatsRow';
import { RecentFillUps } from './components/RecentFillUps';

const goToCapture = () => router.push('/capture');

/** Dashboard: headline metrics + recent fill-ups, from live data. */
export function HomeScreen() {
  const { t } = useI18n();
  const { entries, loading, error, reload, remove } = useFuelEntries();
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await reload();
    } finally {
      setRefreshing(false);
    }
  };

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
  const showCharts = entries.length >= MIN_FILLUPS_FOR_TRENDS;
  return (
    <Screen refreshing={refreshing} onRefresh={onRefresh}>
      <HomeHero totalSpent={summary.totalSpent} />
      <StatsRow summary={summary} />
      <Button label={t('home.addFillUp')} onPress={goToCapture} variant="secondary" icon="add" />
      <RecentFillUps entries={entries} onDelete={remove} />
      {showCharts ? <EfficiencyChart entries={entries} /> : null}
      {showCharts ? <SpendingChart entries={entries} /> : null}
      {showCharts ? (
        <StatBanner
          icon="pricetag"
          label={t('stats.avgPricePerLiter')}
          value={formatDecimal(summary.avgPricePerLiter, 2)}
          unit={`${t('units.currency')}/${t('units.liter')}`}
        />
      ) : null}
      {showCharts ? (
        <StatBanner
          icon="speedometer"
          label={t('stats.totalDistance')}
          value={groupThousands(summary.totalDistanceKm)}
          unit={t('units.km')}
        />
      ) : null}
    </Screen>
  );
}
