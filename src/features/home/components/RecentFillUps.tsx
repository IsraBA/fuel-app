import { View, Pressable } from 'react-native';
import { router } from 'expo-router';
import type { FuelEntry } from '@/shared/types';
import { SectionHeader, Txt } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { spacing } from '@/shared/theme';
import { FillUpRow } from '@/features/fuel';

const MAX_RECENT = 3;

interface Props {
  entries: FuelEntry[];
  onDelete: (id: string) => void;
}

/** Latest 3 fill-ups + a minimal link to the full history. */
export function RecentFillUps({ entries, onDelete }: Props) {
  const { t } = useI18n();
  return (
    <View style={{ gap: spacing.md }}>
      <SectionHeader title={t('tabs.history')} />
      {entries.slice(0, MAX_RECENT).map((entry, i) => (
        <FillUpRow key={entry.id} entry={entry} index={i} onDelete={onDelete} />
      ))}
      {entries.length > MAX_RECENT ? (
        <Pressable
          onPress={() => router.push('/history')}
          style={{ alignItems: 'center', paddingVertical: spacing.sm }}
        >
          <Txt tone="primary">{t('home.viewHistory')}</Txt>
        </Pressable>
      ) : null}
    </View>
  );
}
