import { useState } from 'react';
import { View, Pressable } from 'react-native';
import DateTimePicker, {
  type DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { Txt } from '@/shared/ui';
import { spacing } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';
import { formatDateTime } from '@/shared/utils/format';

type Mode = 'date' | 'time' | null;

/** Editable date+time: tap to pick a date, then the time. Always editable. */
export function DateField({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const { t } = useI18n();
  const [mode, setMode] = useState<Mode>(null);

  const handle = (event: DateTimePickerEvent, picked?: Date) => {
    if (event.type !== 'set' || !picked) return setMode(null);
    const next = new Date(value);
    if (mode === 'date') {
      next.setFullYear(picked.getFullYear(), picked.getMonth(), picked.getDate());
      onChange(next.toISOString());
      setMode('time');
    } else {
      next.setHours(picked.getHours(), picked.getMinutes());
      onChange(next.toISOString());
      setMode(null);
    }
  };

  return (
    <View style={{ gap: spacing.xs, alignItems: 'flex-start' }}>
      <Txt variant="caption" tone="muted">
        {t('capture.date')}
      </Txt>
      <Pressable onPress={() => setMode('date')}>
        <Txt variant="label" tone="primary">
          {formatDateTime(value)}
        </Txt>
      </Pressable>
      {mode ? <DateTimePicker value={new Date(value)} mode={mode} onChange={handle} /> : null}
    </View>
  );
}
