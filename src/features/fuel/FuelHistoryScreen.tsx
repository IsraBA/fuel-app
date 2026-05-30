import { Screen, EmptyState, Loader, SectionHeader } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useFuelEntries } from './hooks/useFuelEntries';
import { FillUpRow } from './components/FillUpRow';

/** Full list of the user's fill-ups, newest first. */
export function FuelHistoryScreen() {
  const { t } = useI18n();
  const { entries, loading, error, reload, remove } = useFuelEntries();

  if (loading) return <Screen><Loader /></Screen>;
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
        <EmptyState icon="time-outline" title={t('home.emptyTitle')} body={t('home.emptyBody')} />
      </Screen>
    );
  }
  return (
    <Screen>
      <SectionHeader title={t('tabs.history')} />
      {entries.map((entry, i) => (
        <FillUpRow key={entry.id} entry={entry} index={i} onDelete={remove} />
      ))}
    </Screen>
  );
}
