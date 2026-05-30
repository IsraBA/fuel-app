import { useState } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, EmptyState, Loader, SectionHeader } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme, spacing } from '@/shared/theme';
import { useFuelHistory } from './hooks/useFuelHistory';
import { FillUpRow } from './components/FillUpRow';

/** Full, paginated list of the user's fill-ups (infinite scroll). */
export function FuelHistoryScreen() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { entries, loading, error, reload, loadMore, remove } = useFuelHistory();
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await reload();
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) return <Screen scroll={false}><Loader /></Screen>;
  if (error) {
    return (
      <Screen scroll={false}>
        <EmptyState icon="alert-circle-outline" title={t('common.error')} />
      </Screen>
    );
  }
  if (entries.length === 0) {
    return (
      <Screen scroll={false}>
        <EmptyState icon="time-outline" title={t('home.emptyTitle')} body={t('home.emptyBody')} />
      </Screen>
    );
  }
  return (
    <Screen scroll={false} padded={false}>
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <FillUpRow entry={item} index={index} onDelete={remove} />
        )}
        ListHeaderComponent={<SectionHeader title={t('tabs.history')} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
      />
    </Screen>
  );
}
