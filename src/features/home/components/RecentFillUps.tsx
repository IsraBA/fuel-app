import { View } from 'react-native';
import type { FuelEntry } from '@/shared/types';
import { SectionHeader } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { spacing } from '@/shared/theme';
import { FillUpRow } from '@/features/fuel';

const MAX_RECENT = 4;

interface Props {
  entries: FuelEntry[];
  onDelete: (id: string) => void;
}

/** "Recent fill-ups" section: a header over the latest few rows. */
export function RecentFillUps({ entries, onDelete }: Props) {
  const { t } = useI18n();
  return (
    <View style={{ gap: spacing.md }}>
      <SectionHeader title={t('tabs.history')} />
      {entries.slice(0, MAX_RECENT).map((entry, i) => (
        <FillUpRow key={entry.id} entry={entry} index={i} onDelete={onDelete} />
      ))}
    </View>
  );
}
