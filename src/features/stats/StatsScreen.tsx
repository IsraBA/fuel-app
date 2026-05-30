import { useState } from 'react';
import { Screen, Loader, EmptyState, SectionHeader } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useFuelEntries } from '@/features/fuel';
import { MIN_FILLUPS_FOR_TRENDS } from '@/shared/constants';
import { summarize, buildChartData, type Metric } from './calculations';
import { BarChart } from './components/BarChart';
import { MetricToggle } from './components/MetricToggle';
import { StatsSummary } from './components/StatsSummary';

/** Trends + insights. Charts unlock once there are enough fill-ups. */
export function StatsScreen() {
  const { t } = useI18n();
  const { entries, loading, error, reload } = useFuelEntries();
  const [metric, setMetric] = useState<Metric>('efficiency');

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
  if (entries.length < MIN_FILLUPS_FOR_TRENDS) {
    return (
      <Screen>
        <EmptyState
          icon="lock-closed-outline"
          title={t('stats.lockedTitle')}
          body={t('stats.lockedBody')}
        />
      </Screen>
    );
  }
  return (
    <Screen>
      <SectionHeader title={t('stats.trends')} />
      <MetricToggle value={metric} onChange={setMetric} />
      <BarChart data={buildChartData(entries, metric)} />
      <StatsSummary summary={summarize(entries)} />
    </Screen>
  );
}
